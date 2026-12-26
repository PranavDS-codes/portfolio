import type { Metadata } from "next";
import { CaseStudyHeader, CaseStudySection, CaseStudyStats } from "@/components/CaseStudyHeader";

export const metadata: Metadata = {
  title: "Brown Heart Assistant | Pranav Pant",
  description: "Designing a medical Q&A assistant that says what it cannot support instead of guessing.",
};

export default function BrownHeartCaseStudy() {
  return (
    <main className="glass mx-3 my-4 max-w-4xl px-5 py-8 sm:px-10 sm:py-12 md:mx-auto md:my-8">
      <CaseStudyHeader
        meta="Medical RAG · Safety · Multi-Agent"
        title="Brown Heart Assistant"
        summary="In most RAG products, a wrong answer is an annoyance. In medical Q&A, it's a safety incident. Brown Heart Assistant was built around that asymmetry from the start."
        tags={["FastAPI", "pgvector", "LangSmith", "Azure OpenAI"]}
      />

      <CaseStudySection title="The problem">
        <p>
          Joshi Health Foundation needed a way to answer cardiovascular health questions at scale from curated
          material, with no clinician reviewing every response. The constraint that shaped everything else: a
          confident wrong answer about medication or symptoms is worse than no answer at all. Answers had to come
          only from the curated sources, cite them, and say plainly when the sources don&apos;t cover a question.
        </p>
      </CaseStudySection>

      <CaseStudySection title="Architecture">
        <p>
          Five source agents (FAQ, MASALA Study, Instagram, YouTube and film) sit behind one contract, covering
          about 6,000 curated chunks. In auto mode, one planner call breaks the question into subquestions, the
          sources are searched in parallel, one global rerank selects 3 to 8 passages, and one streamed synthesis
          call writes the answer while a validator checks its citations. That is 2 model calls on the critical
          path, chosen over an open tool loop for cost, latency and auditability.
        </p>
        <p>
          Retrieval is hybrid: BM25 for lexical matching plus vector search over Azure PostgreSQL with a pgvector
          HNSW index, unified with reciprocal rank fusion and Cohere reranking. The reranker has a timeout, a
          circuit breaker and a deterministic fallback. Answers are generated with Azure OpenAI.
        </p>
      </CaseStudySection>

      <CaseStudySection title="Saying no beats guessing">
        <p>
          A pre-check looks for emergencies before any retrieval or model call, and refuses those outright. Weak
          retrieval downgrades an answer to &quot;partial&quot;, and no match returns &quot;unsupported&quot;
          instead of stretching the evidence. Questions about a person&apos;s own medication or condition get a
          note to talk to a clinician.
        </p>
        <p>
          That&apos;s a deliberate product tradeoff. A system optimized purely for &quot;always answer&quot; will
          eventually answer something it shouldn&apos;t. The emergency check is pattern-based, so a paraphrase can
          slip past it, and the tests record that as a known limitation.
        </p>
      </CaseStudySection>

      <CaseStudySection title="The same discipline upstream">
        <p>
          Grounding only works if the content is trustworthy to begin with. The data pipeline tracks exactly one
          data file in git, the curated FAQ corpus of 343 Q&amp;A rows. A pipeline run rewrites it in place, so
          every change shows up as a reviewable diff, and publishing to production is a manual step taken after
          that review.
        </p>
      </CaseStudySection>

      <CaseStudySection title="Production hardening">
        <p>
          The backend runs on FastAPI on Azure with Blob Storage and PostgreSQL, signed sessions, rate limits and
          admin health checks. LangSmith traces record retrieval scores, routing, citations, refusals, latency and
          token usage, and a background LLM judge and user thumbs are written back as feedback. It ships with 863
          backend tests, 140 Vitest tests and 65 Playwright tests.
        </p>
        <p>
          Non-browser integrations use a separate <code className="text-xs">/service/chat</code> API with
          per-caller keys, rate limits and trace tags. It powers a MASALA Study Assistant site and a WhatsApp bot
          in limited rollout. A companion FAQ dashboard is rebuilt daily from the same database, and the
          assistant&apos;s FAQ citations link straight to it.
        </p>
      </CaseStudySection>

      <CaseStudySection title="Results">
        <CaseStudyStats
          stats={[
            { value: "1,000+", label: "Users served" },
            { value: "863", label: "Backend tests, plus 140 Vitest and 65 Playwright" },
            { value: "5", label: "Source agents behind one router" },
          ]}
        />
      </CaseStudySection>

      <p className="pt-6 text-xs text-slate-500">
        <a href="https://bhai.thebrownheart.com/" className="text-teal hover:text-white" target="_blank" rel="noopener noreferrer">
          Try BHAI ↗
        </a>
        <span className="mx-2">·</span>
        <a href="https://faq.thebrownheart.com/" className="text-teal hover:text-white" target="_blank" rel="noopener noreferrer">
          FAQ Website ↗
        </a>
      </p>
    </main>
  );
}
