import { NextResponse } from "next/server";
import { MODELS, NO_THINKING } from "@/lib/rag";

export const dynamic = "force-dynamic";

// Pings the assistant's models to keep them warm, on a schedule set in
// .github/workflows/keep-warm.yml. Returns 503 when none of them answers, so
// the workflow's `curl -f` fails and the outage is visible.
export async function GET() {
  const apiKey = process.env.NVIDIA_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ warmed: false, reason: "NVIDIA_API_KEY not configured" }, { status: 503 });
  }

  const baseUrl = process.env.NVIDIA_BASE_URL || "https://integrate.api.nvidia.com/v1";

  // Bound each call so one hung model can't hold the route open.
  const PING_TIMEOUT_MS = 8000;

  async function ping(model: string) {
    try {
      const res = await fetch(`${baseUrl}/chat/completions`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model,
          messages: [{ role: "user", content: "warmup" }],
          max_tokens: 1,
          ...NO_THINKING,
        }),
        signal: AbortSignal.timeout(PING_TIMEOUT_MS),
      });
      return { model, warmed: res.ok };
    } catch (err: any) {
      return { model, warmed: false, reason: err.message };
    }
  }

  const results = await Promise.all(MODELS.map(ping));
  const available = results.some((r) => r.warmed);

  return NextResponse.json({ warmed: results.every((r) => r.warmed), results }, { status: available ? 200 : 503 });
}
