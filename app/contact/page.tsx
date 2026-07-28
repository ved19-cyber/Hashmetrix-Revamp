import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";
import { ActionLink } from "@/components/site/button";
import { Tape } from "@/components/site/tape";
import { CONTACT, SOCIALS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk to HashMetrik. Phone, email, WhatsApp and our Hyderabad studio — we reply within two business hours.",
  alternates: { canonical: "/contact" },
};

const ROWS = [
  { icon: Phone, label: "Call", value: CONTACT.phoneDisplay, href: `tel:${CONTACT.phone}` },
  { icon: Mail, label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { icon: Mail, label: "Alternate", value: CONTACT.emailAlt, href: `mailto:${CONTACT.emailAlt}` },
];

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-bone">
        <div aria-hidden className="pointer-events-none absolute inset-0 grain text-ink" />
        <div className="shell relative pt-14 pb-12 md:pt-20 md:pb-16">
          <p className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-slate">
            <span className="text-coral">Contact</span>
            <span aria-hidden className="h-px w-8 bg-ash" />
            <span>Replies within two business hours</span>
          </p>
          <h1 className="mt-7 max-w-4xl font-display text-[clamp(2.5rem,8vw,6rem)] leading-[0.9] font-semibold tracking-[-0.045em] text-balance">
            Tell us what needs to{" "}
            <em className="font-editorial font-normal tracking-[-0.02em] text-coral">move</em>.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-slate">
            The more context you give us, the more useful the first reply is. Numbers welcome.
          </p>
        </div>
      </section>

      <Tape />

      {/* `items-start` so the form card hugs its own height instead of
          stretching to match the taller aside beside it. */}
      <div className="shell grid items-start gap-10 py-14 md:py-20 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-14">
        <div className="rounded-sheet border border-ash bg-bone-2 p-6 md:p-10">
          <ContactForm />
        </div>

        <aside className="rounded-sheet bg-ink p-6 text-bone md:p-10">
          <h2 className="font-display text-2xl font-semibold tracking-[-0.03em]">
            Other ways to reach us
          </h2>

          <ul className="mt-7 border-t border-ash-ink">
            {ROWS.map((row) => (
              <li key={row.label} className="border-b border-ash-ink">
                <a
                  href={row.href}
                  className="group flex items-center gap-4 py-4 transition-colors hover:text-coral"
                >
                  <row.icon aria-hidden className="size-4 shrink-0 text-gold" />
                  <span className="w-20 shrink-0 font-mono text-[10px] uppercase tracking-[0.22em] text-bone/40">
                    {row.label}
                  </span>
                  <span className="text-sm text-bone/85 transition-colors group-hover:text-coral">
                    {row.value}
                  </span>
                </a>
              </li>
            ))}
            <li className="flex items-start gap-4 border-b border-ash-ink py-4">
              <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-gold" />
              <span className="w-20 shrink-0 font-mono text-[10px] uppercase tracking-[0.22em] text-bone/40">
                Studio
              </span>
              <span className="text-sm leading-relaxed text-bone/85">
                {CONTACT.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </span>
            </li>
          </ul>

          {/* Bone background so a blocked or slow embed degrades to a blank
              sheet rather than a black hole in the middle of the card. */}
          <div className="relative mt-8 aspect-video overflow-hidden rounded-sheet border border-ash-ink bg-bone">
            <iframe
              title="Map of the HashMetrik studio in Hayathnagar, Hyderabad"
              src={`https://www.google.com/maps?q=${CONTACT.mapQuery}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0 grayscale-[0.85] contrast-[0.95]"
            />
          </div>

          <div className="mt-8 flex flex-col gap-3">
            <ActionLink href={CONTACT.whatsapp} variant="gold" arrow={false}>
              <MessageCircle aria-hidden className="size-4" />
              WhatsApp us
            </ActionLink>
            <ActionLink href="/book" variant="ghost-ink">
              Book a free consultation
            </ActionLink>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-ash-ink pt-6">
            {SOCIALS.map((s) => (
              <li key={s.code}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-[11px] uppercase tracking-[0.22em] text-bone/50 transition-colors hover:text-coral"
                >
                  {s.code} {s.handle}
                </a>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </>
  );
}
