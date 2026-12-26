"use client";

import { useEffect, useState } from "react";
import { PHASES, PHASE_KEY, phaseFor, type Phase } from "@/lib/phase";

const SUN = "M12 3v2.25m0 13.5V21M3 12h2.25m13.5 0H21M5.75 5.75l1.626 1.626M16.626 16.626l1.626 1.626M5.75 18.25l1.626-1.626M16.626 7.374l1.626-1.626M12 8.25a3.75 3.75 0 100 7.5 3.75 3.75 0 000-7.5z";
const MOON = "M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z";
const HORIZON = "M3 18h18M6 21h12M7.5 18a4.5 4.5 0 019 0M12 7.5V10M5.25 11.25l1.5 1.5M18.75 11.25l-1.5 1.5";

const ICONS: Record<Phase, string> = { dawn: HORIZON, day: SUN, dusk: HORIZON, night: MOON };

// Steps through the four looks. Until it is used, the look follows the clock.
export function ThemeToggle() {
  const [phase, setPhase] = useState<Phase>("night");

  useEffect(() => {
    const sync = () => {
      const picked = sessionStorage.getItem(PHASE_KEY) as Phase | null;
      const next = picked ?? phaseFor(new Date().getHours());
      document.documentElement.dataset.phase = next;
      setPhase(next);
    };
    sync();
    const timer = setInterval(sync, 60000);
    return () => clearInterval(timer);
  }, []);

  const cycle = () => {
    const next = PHASES[(PHASES.indexOf(phase) + 1) % PHASES.length];
    sessionStorage.setItem(PHASE_KEY, next);
    document.documentElement.dataset.phase = next;
    setPhase(next);
  };

  return (
    <button
      onClick={cycle}
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-line bg-white/[0.08] text-slate-200 transition hover:bg-white/[0.16] hover:text-white"
      aria-label={`Change background (now ${phase})`}
      title={`Background: ${phase}`}
    >
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-5 w-5">
        <path strokeLinecap="round" strokeLinejoin="round" d={ICONS[phase]} />
      </svg>
    </button>
  );
}
