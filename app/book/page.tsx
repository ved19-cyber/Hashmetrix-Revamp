import type { Metadata } from "next";
import { BookingFlow } from "@/components/book/booking-flow";
import { Tape } from "@/components/site/tape";

export const metadata: Metadata = {
  title: "Book a free consultation",
  description:
    "Book a free 30-minute growth consultation with a senior HashMetrik strategist. Pick a service, choose a slot, and get a written growth thesis within 48 hours.",
  alternates: { canonical: "/book" },
};

export default function BookPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-bone">
        <div aria-hidden className="pointer-events-none absolute inset-0 grain text-ink" />
        <div className="shell relative pt-14 pb-12 md:pt-20 md:pb-16">
          <p className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-slate">
            <span className="text-coral">Consultation</span>
            <span aria-hidden className="h-px w-8 bg-ash" />
            <span>30 minutes · free · no obligation</span>
          </p>
          <h1 className="mt-7 max-w-4xl font-display text-[clamp(2.5rem,8vw,6rem)] leading-[0.9] font-semibold tracking-[-0.045em] text-balance">
            Let&rsquo;s map your next{" "}
            <em className="font-editorial font-normal tracking-[-0.02em] text-coral">quarter</em>.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-slate">
            Four short steps. You leave the call with a written growth thesis for your brand within
            48 hours — whether or not you hire us.
          </p>
        </div>
      </section>

      <Tape />

      <div className="shell">
        <BookingFlow />
      </div>
    </>
  );
}
