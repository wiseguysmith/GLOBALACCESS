"use client";
import { useState } from "react";
import { eventDetails, teamPrice, usd } from "@/config/event-offers";
export function TeamHospitalityEstimate() {
  const [selected, setSelected] = useState([false, false]);
  const count = selected.filter(Boolean).length as 0 | 1 | 2;
  return <fieldset className="my-5 border-y border-navy/15 py-5"><legend className="text-sm font-medium">Explore team hospitality</legend>
    {selected.map((value, index) => <label key={index} className="flex min-h-11 items-center gap-3 text-sm"><input type="checkbox" checked={value} onChange={() => setSelected(current => current.map((item, i) => i === index ? !item : item))} className="size-4 accent-[#735b2c]"/>Golfer {index + 1}: accommodation & dinner (+{usd(eventDetails.hospitality.amount)})</label>)}
    <p className="mt-3 font-medium" aria-live="polite">Team total: {usd(teamPrice(count))}</p><p className="mt-2 text-sm leading-relaxed text-slate">Price illustration only. Selections are not saved or sent. Confirm separate hospitality availability and make your selections through Friendly Sky.</p>
  </fieldset>;
}
