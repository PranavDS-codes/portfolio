export type Phase = "dawn" | "day" | "dusk" | "night";

export const PHASES: Phase[] = ["dawn", "day", "dusk", "night"];

// sessionStorage key for a visitor's manual pick, which lasts for that tab only.
export const PHASE_KEY = "phase";

// Also serialised into the inline script in layout.tsx, so keep it self-contained.
export function phaseFor(hour: number): Phase {
  return hour < 5 ? "night" : hour < 8 ? "dawn" : hour < 17 ? "day" : hour < 20 ? "dusk" : "night";
}
