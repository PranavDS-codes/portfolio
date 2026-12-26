"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

// The visitor's own time, date and greeting. Rendered after mount because the
// server doesn't know their time zone.
export function DayHeader({ className }: { className?: string }) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 10000);
    return () => clearInterval(timer);
  }, []);

  const hour = now?.getHours() ?? 0;
  const greeting = hour < 12 ? "Good morning." : hour < 17 ? "Good afternoon." : "Good evening.";

  return (
    // Centred and stacked on phones; a compact row above the left panel on wider screens.
    <div
      className={cn(
        "flex min-h-[9.5rem] shrink-0 flex-col items-center text-center [text-shadow:0_2px_14px_rgba(0,0,0,0.35)] md:min-h-[5rem] md:flex-row md:gap-4 md:px-5 md:text-left",
        className,
      )}
    >
      {now && (
        <>
          <p className="text-6xl font-extralight leading-none tracking-tight tabular-nums text-white sm:text-7xl md:text-5xl">
            {now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", hourCycle: "h23" })}
          </p>
          <div>
            <p className="mt-2 text-xl font-medium text-white sm:text-2xl md:mt-0 md:text-base">{greeting}</p>
            <p className="mt-1 text-sm text-slate-300 md:text-xs">
              {now.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
            </p>
          </div>
        </>
      )}
    </div>
  );
}
