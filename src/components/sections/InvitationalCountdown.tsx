"use client";

import { useEffect, useState } from "react";
import { eventDetails } from "@/config/event-offers";
import { SAN_ANTONIO_EVENT_DAY } from "@/config/invitational";

const eventDay = Date.parse(SAN_ANTONIO_EVENT_DAY);

export function InvitationalCountdown() {
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null);

  useEffect(() => {
    const update = () => {
      const remaining = Math.max(0, Math.ceil((eventDay - Date.now()) / 1000));
      setSecondsLeft(remaining);
      if (remaining === 0) window.clearInterval(interval);
    };
    const interval = window.setInterval(update, 1000);
    update();
    return () => window.clearInterval(interval);
  }, []);

  const units = [
    { label: "Days", divisor: 86400 },
    { label: "Hours", divisor: 3600, modulus: 24 },
    { label: "Minutes", divisor: 60, modulus: 60 },
    { label: "Seconds", divisor: 1, modulus: 60 },
  ];

  return (
    <div className="grid gap-4 rounded-sm border border-gold/30 bg-linear-to-br from-navy to-midnight p-4 text-white sm:p-6 lg:grid-cols-[1fr_2fr] lg:items-center">
      <div>
        <p className="eyebrow text-gold">{secondsLeft === 0 ? "Invitational date" : "Countdown to the Invitational"}</p>
        <time dateTime={eventDetails.golfIso} className="mt-2 block text-sm text-white/80">
          {eventDetails.golfDate} · {eventDetails.location}
        </time>
      </div>
      {secondsLeft !== 0 && (
        <div role="timer" aria-label="Time until the Invitational" aria-live="off" className="grid grid-cols-4 divide-x divide-gold/25 border-y border-gold/25">
          {units.map(({ label, divisor, modulus }) => {
            const total = secondsLeft === null ? null : Math.floor(secondsLeft / divisor);
            const value = total === null ? "–" : String(modulus ? total % modulus : total).padStart(2, "0");
            return (
              <div key={label} className="py-3 text-center">
                <span className="block font-display text-[clamp(1.2rem,4vw,2.6rem)] leading-none font-medium text-gold tabular-nums">{value}</span>
                <span className="mt-2 block text-[0.65rem] text-white/75 sm:text-xs">{label}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
