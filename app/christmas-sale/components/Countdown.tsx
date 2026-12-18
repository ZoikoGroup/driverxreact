"use client";

import { useSyncExternalStore } from "react";
import { FONT_DISPLAY } from "./fonts";
import { OFFER } from "./offer-data";

const { year, monthIndex, day, hour, minute } = OFFER.endsAt;

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 1000);
  return () => window.clearInterval(id);
}

// Whole seconds keep the snapshot stable between renders within the same second.
const getNow = () => Math.floor(Date.now() / 1000);
// Nothing time-based is rendered on the server, so hydration always matches.
const getServerNow = () => null;

const pad = (value: number) => String(value).padStart(2, "0");

export function Countdown() {
  const now = useSyncExternalStore(subscribe, getNow, getServerNow);

  const end = new Date(year, monthIndex, day, hour, minute, 59).getTime() / 1000;
  const remaining = now === null ? null : Math.max(0, end - now);

  if (remaining === 0) {
    return (
      <p className="rounded-[14px] bg-[#eaf3f2] px-4 py-5 text-center text-[15px] font-semibold text-[#1e5b55]">
        This offer has ended.
      </p>
    );
  }

  const units =
    remaining === null
      ? null
      : [
          { label: "Days", value: Math.floor(remaining / 86400) },
          { label: "Hours", value: Math.floor((remaining % 86400) / 3600) },
          { label: "Mins", value: Math.floor((remaining % 3600) / 60) },
          { label: "Secs", value: remaining % 60 },
        ];

  return (
    <div
      role="timer"
      aria-label="Time left in the holiday offer"
      className="grid grid-cols-4 gap-2"
    >
      {(units ?? ["Days", "Hours", "Mins", "Secs"].map((label) => ({ label, value: null }))).map(
        (unit) => (
          <div
            key={unit.label}
            className="flex flex-col items-center rounded-[12px] bg-[#eaf3f2] px-1 pb-2 pt-[10px]"
          >
            <span
              // Seconds tick every second; keep them out of the live announcement.
              aria-hidden={unit.label === "Secs"}
              className={`${FONT_DISPLAY} text-[26px] font-bold leading-none tabular-nums text-[#1e5b55]`}
            >
              {unit.value === null ? "--" : pad(unit.value)}
            </span>
            <span className="mt-[6px] text-[11px] font-medium uppercase tracking-[0.08em] text-[#56677a]">
              {unit.label}
            </span>
          </div>
        ),
      )}
    </div>
  );
}
