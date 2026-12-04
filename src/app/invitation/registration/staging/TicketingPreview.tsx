"use client";

import { useState } from "react";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { ArrowUpRight, Check, Flag, Globe2, Ticket } from "lucide-react";
import { refundAmount, reviewHours, splitPaymentHours, ticketOptions, usd, type RefundReason, type TicketProduct } from "@/lib/registration/ticketing";

type Status = "awaiting_teammate" | "pending_review" | "awaiting_pairing" | "confirmed" | "refunded" | "canceled";
type Order = { product: TicketProduct; status: Status; paid: number; refund?: number };

const statusCopy: Record<Status, string> = {
  awaiting_teammate: "First payment received · Waiting for teammate",
  pending_review: "Payment received · Pending approval",
  awaiting_pairing: "Approved · GLOBAL is arranging your team",
  confirmed: "Confirmed",
  refunded: "Refund recorded in preview",
  canceled: "Canceled · No refund",
};

const ticketIcons = { gcn: Globe2, summit: Ticket, solo: Flag, team: Flag };
const featuredImages = { gcn: "/images/boardroom.webp", team: "/images/briggs-aerial.webp" };

export function TicketingPreview({ publicPreview = false }: { publicPreview?: boolean }) {
  const [product, setProduct] = useState<TicketProduct>("gcn");
  const [split, setSplit] = useState(false);
  const [order, setOrder] = useState<Order | null>(null);
  const [days, setDays] = useState(30);
  const [note, setNote] = useState("");
  const offer = ticketOptions[product];

  function updateStatus(status: Status) {
    if (order) setOrder({ ...order, status });
  }

  function refund(reason: RefundReason) {
    if (!order) return;
    setNote("");
    const amount = refundAmount(order.paid, reason, days);
    if (amount === null) {
      setNote("Refunds more than 60 days before the event need a policy decision.");
      return;
    }
    setOrder({ ...order, status: amount > 0 ? "refunded" : "canceled", refund: amount });
  }

  return (
    <section className="event-utility-page min-h-screen bg-ivory">
      <div className="surface-dark border-b border-gold/30 bg-linear-to-br from-navy via-midnight to-abyss pt-[calc(var(--header-h)+3.5rem)] pb-12 text-white sm:pb-16">
        <div className="container-x">
          <p className="eyebrow text-gold">San Antonio · February 3–4, 2027</p>
          <h1 className="text-display mt-4 max-w-4xl">GLOBAL <em className="serif-accent text-gold">Invitational.</em></h1>
          <p className="mt-5 text-base text-white/75">Choose your pass or golf entry.</p>
        </div>
      </div>
      <div className="container-x py-9 sm:py-12">
        <div className="grid items-start gap-7 xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <div className="grid gap-4 md:grid-cols-2">
          {(["gcn", "team", "summit", "solo"] as const).map((key) => {
            const ticket = ticketOptions[key];
            const Icon = ticketIcons[key];
            const featuredImage = key === "gcn" || key === "team" ? featuredImages[key] : null;
            const featured = Boolean(featuredImage);
            const selected = product === key;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={product === key}
                onClick={() => { setProduct(key); setSplit(false); setOrder(null); setNote(""); }}
                className={`group relative isolate flex cursor-pointer flex-col gap-2 overflow-hidden rounded-sm border p-5 text-left transition-[border-color,box-shadow,translate] duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 motion-safe:hover:-translate-y-0.5 ${featured ? "min-h-72 justify-end bg-navy text-white sm:p-8 md:col-span-2" : "min-h-48 bg-white text-ink"} ${selected ? "border-gold ring-1 ring-gold shadow-lg" : "border-navy/15 hover:border-gold/70"}`}
              >
                {featuredImage && <>
                  <Image src={featuredImage} alt="" fill sizes="(min-width: 1280px) 60vw, 100vw" className="-z-20 object-cover object-center transition-transform duration-700 motion-safe:group-hover:scale-105" />
                  <span aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-abyss via-abyss/90 to-navy/40" />
                </>}
                <span className="mb-2 flex items-center justify-between gap-2">
                  <Icon aria-hidden="true" size={20} className={featured ? "text-gold" : "text-gold-ink"} />
                  <span aria-hidden="true" className={`grid size-8 place-items-center rounded-full border ${selected ? "border-gold bg-gold text-navy" : featured ? "border-white/40 text-white" : "border-navy/20 text-navy"}`}>
                    {selected ? <Check size={16} /> : <ArrowUpRight size={15} />}
                  </span>
                </span>
                <span className={`font-display font-medium ${featured ? "text-3xl sm:text-4xl" : "text-lg"}`}>{ticket.name}</span>
                <span className={`font-display tabular-nums ${featured ? "text-4xl text-gold" : "text-2xl text-gold-ink"}`}>
                  {usd(ticket.amount)}{featured && <span className="ml-2 text-sm text-white/80">{key === "gcn" ? "/ year" : "/ team"}</span>}
                </span>
                <span className="text-xs font-medium">{ticket.date}</span>
                <span className={`max-w-md text-sm leading-relaxed ${featured ? "text-white/85" : "text-slate"}`}>{ticket.description}</span>
              </button>
            );
          })}
        </div>
        <div className="event-form rounded-sm shadow-lg xl:sticky xl:top-[calc(var(--header-h)+1.25rem)]">
          <div className="border-b border-navy/15 pb-5">
            <p className="eyebrow text-gold-ink">{publicPreview ? "Inquiries open by email" : "Checkout preview"}</p>
            <h2 className="mt-2 font-display text-2xl">{offer.name}</h2>
            <p className="mt-2 text-sm text-slate">{publicPreview ? "Online payments are closed. Email GLOBAL to express interest and ask about availability." : "Payments, approvals, and refunds are simulated."}</p>
          </div>
          {publicPreview ? (
            <>
              <p>{offer.description}</p>
              <a className="event-button justify-self-start" href={`mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(`San Antonio 2027 | ${offer.name}`)}`}>
                Email about {offer.name}
              </a>
            </>
          ) : <>
          <ol aria-label="Registration steps" className="grid grid-cols-3 gap-2 text-xs font-medium">
            {["Payment", "Review", "Admission"].map((step, index) => {
              const current = !order || order.status === "awaiting_teammate" ? 0 : order.status === "confirmed" || order.status === "awaiting_pairing" ? 2 : 1;
              const ended = order?.status === "refunded" || order?.status === "canceled";
              return (
                <li key={step} aria-current={!ended && current === index ? "step" : undefined} className={`border-t-2 pt-2 ${!ended && index <= current ? "border-gold text-ink" : "border-navy/15 text-slate"}`}>
                  {step}
                </li>
              );
            })}
          </ol>
          {!order && (
            <>
              <p>GLOBAL aims to review each fully paid purchase within {reviewHours} hours. If GLOBAL declines your purchase, you receive a full refund.</p>
              {product === "team" && <label className="flex items-start gap-3"><input type="checkbox" className="mt-1" checked={split} onChange={(event) => setSplit(event.target.checked)} />Split payment into two {usd(offer.amount / 2)} shares. The second golfer has {splitPaymentHours} hours after the first payment.</label>}
              <button type="button" className="event-button justify-self-start" onClick={() => setOrder({ product, status: split ? "awaiting_teammate" : "pending_review", paid: split ? offer.amount / 2 : offer.amount })}>
                Simulate paying {usd(split ? offer.amount / 2 : offer.amount)}
              </button>
            </>
          )}
          {order && (
            <>
              <p role="status" className="font-medium">{statusCopy[order.status]} · {usd(order.paid)} paid{order.refund !== undefined ? ` · ${usd(order.refund)} refunded` : ""}</p>
              <div className="flex flex-wrap gap-3">
                {order.status === "awaiting_teammate" && <>
                  <button type="button" className="event-button" onClick={() => setOrder({ ...order, status: "pending_review", paid: offer.amount })}>Simulate second payment</button>
                  <button type="button" className="event-button event-button-light" onClick={() => refund("split_expired")}>Simulate 48-hour expiry</button>
                </>}
                {order.status === "pending_review" && <>
                  <button type="button" className="event-button" onClick={() => updateStatus(order.product === "solo" ? "awaiting_pairing" : "confirmed")}>Simulate approval</button>
                  <button type="button" className="event-button event-button-light" onClick={() => refund("declined")}>Simulate decline</button>
                </>}
                {order.status === "awaiting_pairing" && <>
                  <button type="button" className="event-button" onClick={() => updateStatus("confirmed")}>Simulate teammate match</button>
                  <button type="button" className="event-button event-button-light" onClick={() => refund("no_golf_spot")}>Simulate no spot</button>
                </>}
              </div>
              {order.status === "confirmed" && <>
                <label className="event-field">Days before event at cancellation
                  <input type="number" min="0" max="365" step="1" value={days} onChange={(event) => setDays(event.target.valueAsNumber)} />
                </label>
                <div className="flex flex-wrap gap-3">
                  <button type="button" className="event-button event-button-light" disabled={!Number.isInteger(days) || days < 0} onClick={() => refund("buyer_cancellation")}>Simulate buyer cancellation</button>
                  <button type="button" className="event-button event-button-light" onClick={() => refund("event_canceled")}>Simulate event cancellation</button>
                  <button type="button" className="event-button event-button-light" onClick={() => refund("event_postponed")}>Request refund after postponement</button>
                </div>
              </>}
              {note && <p role="status">{note}</p>}
              <button type="button" className="justify-self-start underline" onClick={() => { setOrder(null); setNote(""); }}>Reset preview</button>
            </>
          )}
          <p className="text-sm text-slate">Approved buyer cancellations receive 90% back 31–60 days before the event and 50% back 7–30 days before the event. Cancellations fewer than 7 days out receive no refund. If GLOBAL postpones the event, buyers can keep their admission for the new date or request a full refund.</p>
          </>}
        </div>
        </div>
      </div>
    </section>
  );
}
