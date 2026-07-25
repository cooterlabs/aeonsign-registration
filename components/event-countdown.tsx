"use client";

import { useEffect, useState } from "react";

function msRemaining(targetIso: string): number {
  return Math.max(new Date(targetIso).getTime() - Date.now(), 0);
}

function splitDuration(ms: number) {
  const totalSeconds = Math.floor(ms / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

export function EventCountdown({ targetIso }: { targetIso: string }) {
  const [remaining, setRemaining] = useState(() => msRemaining(targetIso));

  useEffect(() => {
    const interval = setInterval(() => {
      setRemaining(msRemaining(targetIso));
    }, 1000);
    return () => clearInterval(interval);
  }, [targetIso]);

  if (remaining <= 0) {
    return <p className="mt-4 text-sm font-semibold text-accent">We&apos;re live now</p>;
  }

  const { days, hours, minutes, seconds } = splitDuration(remaining);
  const units = [
    { label: "Days", value: days },
    { label: "Hours", value: hours },
    { label: "Min", value: minutes },
    { label: "Sec", value: seconds, suppressHydrationWarning: true },
  ];

  return (
    <div className="mt-4 flex gap-3" role="timer" aria-live="off">
      {units.map((unit) => (
        <div
          key={unit.label}
          className="flex min-w-14 flex-col items-center rounded-lg bg-neutral-50 px-3 py-2 ring-1 ring-black/5"
        >
          <span
            className="font-mono text-lg font-bold tabular-nums text-neutral-900"
            suppressHydrationWarning={unit.suppressHydrationWarning}
          >
            {String(unit.value).padStart(2, "0")}
          </span>
          <span className="text-[10px] uppercase tracking-wide text-neutral-500">
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  );
}
