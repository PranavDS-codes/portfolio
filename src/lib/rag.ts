import { traceable } from "langsmith/traceable";
import { knowledgeChunks, type KnowledgeChunk } from "@/data/rag/knowledge";
import { langsmithClient } from "./langsmith";

export type AskResult =
  | { answer: string; citations: KnowledgeChunk[] }
  | { error: string; status: number };

// The whole knowledge base is small (about 4K tokens), so every question gets
// all of it. That avoids an embedding model and never drops facts from
// questions that span many entries, such as counting publications.
const CONTEXT = knowledgeChunks
  .map((chunk) => `[Source ID: ${chunk.id}]\nSection: ${chunk.section}\nTitle: ${chunk.title}\nFact: ${chunk.snippet}`)
  .join("\n\n");

const SYSTEM_PROMPT = `You are a professional AI assistant answering questions about Pranav Pant, an AI/ML/Data Engineer.
Answer the question STRICTLY using ONLY the facts provided in the Context below. Do not extrapolate, assume, or pull outside facts.
Your answer should be professional, clear, and descriptive (around 3 to 5 sentences or a structured paragraph), fully answering the user's question using the retrieved facts.
Support every statement you make by citing the Source ID inline, for example: "...developed Brown Heart Assistant [experience-jhf] using FastAPI [experience-jhf-tech]."
If the context does not contain the answer to the question, state: "I couldn't find sufficient information in Pranav's portfolio to answer that."`;

// Tried in order: the next model is used only if the one before it errors or
// sends no token in time.
export const MODELS = (
  process.env.ASSISTANT_MODELS ||
  "nvidia/nemotron-3.5-super-vl-120b-a12b,nvidia/nemotron-3-nano-omni-30b-a3b-reasoning"
)
  .split(",")
  .map((m) => m.trim())
  .filter(Boolean);

const FIRST_TOKEN_TIMEOUT_MS = 8000;
const LAST_MODEL_TIMEOUT_MS = 45000;

// Turns off reasoning. Shared with the /api/warm ping so it sends the same
// request shape as real traffic.
export const NO_THINKING = { chat_template_kwargs: { thinking: false, enable_thinking: false } };

function buildChatRequestBody(model: string, question: string, contextStr: string) {
  return {
    model,
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: `Context:\n${contextStr}\n\nQuestion: ${question}` },
    ],
    temperature: 0.1,
    max_tokens: 1024,
    stream: true,
    ...NO_THINKING,
  };
}

interface StreamChatArgs {
  model: string;
  question: string;
  contextStr: string;
  baseUrl: string;
  apiKey: string;
  signal: AbortSignal;
}

// Streams raw content deltas for a single model's chat completion. Wrapped in
// traceable so every attempt shows up as its own LangSmith span.
async function* streamChatModelImpl({ model, question, contextStr, baseUrl, apiKey, signal }: StreamChatArgs) {
  const res = await fetch(`${baseUrl}/chat/completions`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(buildChatRequestBody(model, question, contextStr)),
    signal,
  });

  if (!res.ok || !res.body) {
    const errText = res.body ? await res.text() : `HTTP ${res.status}`;
    throw new Error(`NVIDIA Chat API Error (${model}): ${errText}`);
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop() ?? "";
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed.startsWith("data:")) continue;
        const payload = trimmed.slice("data:".length).trim();
        if (payload === "[DONE]") return;
        let parsed: any;
        try {
          parsed = JSON.parse(payload);
        } catch {
          continue;
        }
        const delta = parsed.choices?.[0]?.delta?.content;
        if (delta) yield delta as string;
      }
    }
  } finally {
    reader.releaseLock();
  }
}

const streamChatModel = traceable(streamChatModelImpl, {
  name: "generateAnswer",
  run_type: "llm",
  client: langsmithClient,
  processInputs: ({ question, contextStr, model }: StreamChatArgs) => ({ model, question, context: contextStr }),
  aggregator: (chunks: string[]) => ({ answer: chunks.join("") }),
});

// Yields from the first model that produces a token. Once tokens are flowing
// there is no switching, so a later failure is reported to the caller.
async function* generate(question: string, baseUrl: string, apiKey: string): AsyncGenerator<AskStreamEvent, void, unknown> {
  const failures: string[] = [];

  for (let index = 0; index < MODELS.length; index++) {
    const model = MODELS[index];
    const controller = new AbortController();
    const timeoutMs = index === MODELS.length - 1 ? LAST_MODEL_TIMEOUT_MS : FIRST_TOKEN_TIMEOUT_MS;
    const timer = setTimeout(() => controller.abort(new Error(`no response in ${timeoutMs}ms`)), timeoutMs);
    const iterator = streamChatModel({ model, question, contextStr: CONTEXT, baseUrl, apiKey, signal: controller.signal })[
      Symbol.asyncIterator
    ]();

    // try/finally so a client disconnect also aborts the request and closes the span.
    try {
      let result: IteratorResult<string>;
      try {
        result = await iterator.next();
        if (result.done) throw new Error("produced no output");
      } catch (err: any) {
        failures.push(`${model}: ${err?.message || String(err)}`);
        console.warn("Model failed, trying the next one:", failures[failures.length - 1]);
        continue;
      }
      clearTimeout(timer);

      yield { type: "meta", model };
      while (!result.done) {
        yield { type: "token", text: result.value };
        result = await iterator.next();
      }
      return;
    } finally {
      clearTimeout(timer);
      controller.abort();
      iterator.return?.(undefined)?.catch(() => {});
    }
  }

  throw new Error(`All models failed: ${failures.join("; ")}`);
}

export type AskStreamEvent =
  | { type: "meta"; model: string }
  | { type: "token"; text: string }
  | { type: "done"; answer: string; citations: KnowledgeChunk[] }
  | { type: "error"; message: string; status: number };

export async function* streamAnswer(question: string): AsyncGenerator<AskStreamEvent, void, unknown> {
  const apiKey = process.env.NVIDIA_API_KEY;
  if (!apiKey) {
    yield {
      type: "done",
      answer: "API Key Not Found: The NVIDIA_API_KEY environment variable is not configured. Please add it to your .env.local file to activate this assistant.",
      citations: [],
    };
    return;
  }

  const baseUrl = process.env.NVIDIA_BASE_URL || "https://integrate.api.nvidia.com/v1";

  let rawAnswer = "";
  try {
    for await (const event of generate(question, baseUrl, apiKey)) {
      if (event.type === "token") rawAnswer += event.text;
      yield event;
    }
  } catch (err: any) {
    yield { type: "error", message: err.message || "Chat completion request failed.", status: 502 };
    return;
  }

  // Resolve citations used in the answer
  const citations: KnowledgeChunk[] = [];
  const idRegex = /[\[【]([a-zA-Z0-9-]+)[\]】]/g;
  let match;
  const matchedIds = new Set<string>();

  while ((match = idRegex.exec(rawAnswer)) !== null) {
    matchedIds.add(match[1]);
  }

  // Map matched IDs back to chunks in our index
  matchedIds.forEach((id) => {
    const found = knowledgeChunks.find((chunk) => chunk.id === id);
    if (found) {
      citations.push(found);
    }
  });

  // Format cited references in text to be user-friendly numbers: [1], [2]
  let formattedAnswer = rawAnswer;
  const citationMap: Record<string, number> = {};
  citations.forEach((cit, idx) => {
    citationMap[cit.id] = idx + 1;
  });

  Object.keys(citationMap).forEach((id) => {
    const displayNum = citationMap[id];
    // Replace standard "[id]" or thick "【id】" with "[displayNum]"
    const regex = new RegExp(`([\\[【])\\s*${id}\\s*([\\]】])`, "g");
    formattedAnswer = formattedAnswer.replace(regex, `[${displayNum}]`);
  });

  yield { type: "done", answer: formattedAnswer, citations };
}

// Drains the stream into a single result — used only by the build-time
// precompute script (scripts/build-suggested-answers.ts), which needs one
// finished AskResult to write into precomputed-answers.json, not a live
// stream. Real requests go through streamAnswer directly (see api/ask/route.ts).
export async function answerQuestion(question: string): Promise<AskResult> {
  for await (const event of streamAnswer(question)) {
    if (event.type === "done") {
      return { answer: event.answer, citations: event.citations };
    }
    if (event.type === "error") {
      return { error: event.message, status: event.status };
    }
  }
  return { error: "Stream ended without a result.", status: 500 };
}
