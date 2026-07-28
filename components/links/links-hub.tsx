import Link from "next/link";
import type { ComponentType } from "react";
import { ArrowUpRight, Globe, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Facebook, Instagram, Linkedin, Youtube } from "@/components/site/brand-icons";
import { ActionLink } from "@/components/site/button";
import { Accent, Section, SectionHead } from "@/components/site/section";
import { Tape } from "@/components/site/tape";
import { CopyButton, SaveContactButton, SharePageButton } from "@/components/links/links-actions";
import { CONTACT, SOCIALS } from "@/lib/content";
import { cn } from "@/lib/utils";

/**
 * /links — the sheet.
 *
 * This is the page a printed QR, a bio link and a business card all land on,
 * so it is built as the site's own spec sheet rather than a stack of buttons:
 * every channel is a row on the tick rule, led by the code it is filed under,
 * in the same paper-and-reading language as the rest of the site.
 */

type Tone = "bone" | "ink";

type Channel = {
  /** The row's reading — the code this channel is filed under. */
  code: string;
  label: string;
  /** The handle, number or address the row actually resolves to. */
  value: string;
  href: string;
  Icon: ComponentType<{ className?: string }>;
  external?: boolean;
  /** Present when the value is worth keeping, not only opening. */
  copyValue?: string;
};

const FOLLOW_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  IG: Instagram,
  LI: Linkedin,
  YT: Youtube,
  FB: Facebook,
};

/* Built from the same list the masthead, footer and contact page publish, so
   a changed handle is changed in exactly one place. */
const FOLLOW: Channel[] = SOCIALS.map((social) => ({
  code: social.code,
  label: social.label,
  value: social.handle,
  href: social.href,
  Icon: FOLLOW_ICONS[social.code],
  external: true,
}));

const REACH: Channel[] = [
  {
    code: "TEL",
    label: "Call the team",
    value: CONTACT.phoneDisplay,
    href: `tel:${CONTACT.phone}`,
    Icon: Phone,
    copyValue: CONTACT.phoneDisplay,
  },
  {
    code: "WA",
    label: "WhatsApp",
    value: CONTACT.phoneDisplay,
    href: CONTACT.whatsapp,
    Icon: MessageCircle,
    external: true,
  },
  {
    code: "MAIL",
    label: "Email us",
    value: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
    Icon: Mail,
    copyValue: CONTACT.email,
  },
  {
    code: "ALT",
    label: "Alternate inbox",
    value: CONTACT.emailAlt,
    href: `mailto:${CONTACT.emailAlt}`,
    Icon: Mail,
    copyValue: CONTACT.emailAlt,
  },
  {
    code: "MAP",
    label: "Visit the studio",
    value: "Hayathnagar, Hyderabad",
    href: `https://www.google.com/maps?q=${CONTACT.mapQuery}`,
    Icon: MapPin,
    external: true,
  },
  {
    code: "WEB",
    label: "Website",
    value: "hashmetrik.com",
    href: "/",
    Icon: Globe,
  },
];

/* The note is what each page is for — a reason to tap, not a second label. */
const PAGES = [
  { label: "Services", href: "/#services", note: "Six levers" },
  { label: "Who we help", href: "/#audiences", note: "Eight sectors" },
  { label: "Why us", href: "/#why", note: "How we work" },
  { label: "Contact", href: "/contact", note: "Brief us" },
];

const ROW: Record<Tone, { edge: string; hover: string; icon: string; value: string; copy: string }> =
  {
    bone: {
      edge: "border-ash",
      hover: "hover:bg-ink/[0.03]",
      icon: "text-slate",
      value: "text-slate",
      copy: "border-ash text-slate hover:border-coral hover:text-coral",
    },
    ink: {
      edge: "border-ash-ink",
      hover: "hover:bg-bone/[0.03]",
      icon: "text-gold",
      value: "text-bone/55",
      copy: "border-ash-ink text-bone/55 hover:border-coral hover:text-coral",
    },
  };

export function LinksHub() {
  return (
    <>
      <section className="relative overflow-hidden bg-bone">
        <div aria-hidden className="pointer-events-none absolute inset-0 grain text-ink" />

        <div className="shell relative pt-14 pb-12 md:pt-20 md:pb-16">
          <p className="rise flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-slate">
            <span className="text-coral">All links</span>
            <span aria-hidden className="h-px w-8 bg-ash" />
            <span>One tap to any channel</span>
          </p>

          <h1 className="rise mt-7 max-w-4xl font-display text-[clamp(2.5rem,8vw,6rem)] leading-[0.9] font-semibold tracking-[-0.045em] text-balance">
            One sheet. <Accent>Every</Accent> channel.
          </h1>

          <p
            className="rise mt-7 max-w-xl text-lg leading-relaxed text-slate"
            style={{ animationDelay: "80ms" }}
          >
            Follow the studio, message the team directly, or take a free consultation slot. These
            are the same numbers we answer every day.
          </p>

          <div
            className="rise mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
            style={{ animationDelay: "140ms" }}
          >
            <ActionLink href="/book" className="h-14 px-7">
              Book a free consultation
            </ActionLink>
            <SaveContactButton className="h-14 px-7" />
            <SharePageButton className="h-14 px-7" />
          </div>

          {/* The sheet's own reading: what it holds, where it is answered
              from, and how long a reply takes. */}
          <p
            className="rise mt-12 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-ash pt-6 font-mono text-[10px] uppercase tracking-[0.28em] tabular text-slate"
            style={{ animationDelay: "200ms" }}
          >
            <span>{FOLLOW.length + REACH.length} channels</span>
            <span aria-hidden className="h-px w-6 bg-ash" />
            <span>Hyderabad 17.33°N 78.60°E</span>
            <span aria-hidden className="h-px w-6 bg-ash" />
            <span>Replies within two business hours</span>
          </p>
        </div>
      </section>

      <Tape />

      <Section reading="01" label="Reach us" tone="ink">
        <div className="py-20 md:py-28">
          <SectionHead
            reading="01"
            eyebrow="Reach us"
            tone="ink"
            title={
              <>
                Straight to the <Accent>team</Accent>.
              </>
            }
            desc="Phone and WhatsApp during business hours, email any time. Tap to open, or copy the value to keep."
          />
          <ChannelList channels={REACH} tone="ink" />
        </div>
      </Section>

      <Section reading="02" label="Follow">
        <div className="py-20 md:py-28">
          <SectionHead
            reading="02"
            eyebrow="Follow"
            title={
              <>
                Where we <Accent>publish</Accent>.
              </>
            }
            desc="Campaign work, client results and the occasional teardown of something that worked — filed by network."
          />
          <ChannelList channels={FOLLOW} tone="bone" />
        </div>
      </Section>

      <Section reading="03" label="The site">
        <div className="pb-20 md:pb-28">
          {/* No top padding: the Follow rows above already close on a full
              band of space, and doubling it opens a hole in the sheet. */}
          <SectionHead
            reading="03"
            eyebrow="On the site"
            title={
              <>
                Rather read <Accent>first</Accent>?
              </>
            }
            desc="The full case for working with us, in the order most people ask about it."
            action={
              <ActionLink href="/book" className="h-12">
                Book a free consultation
              </ActionLink>
            }
          />

          <ul className="mt-14 grid border-t border-ash sm:grid-cols-2 sm:gap-x-12 md:mt-20">
            {PAGES.map((page) => (
              <li key={page.label} className="reveal">
                <Link
                  href={page.href}
                  className="group flex items-center justify-between gap-6 border-b border-ash py-5 transition-colors duration-300 hover:text-coral"
                >
                  <span className="font-display text-xl font-semibold tracking-[-0.03em] md:text-2xl">
                    {page.label}
                  </span>
                  <span className="flex items-center gap-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate">
                      {page.note}
                    </span>
                    <ArrowUpRight
                      aria-hidden
                      className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </>
  );
}

function ChannelList({ channels, tone }: { channels: Channel[]; tone: Tone }) {
  const t = ROW[tone];

  return (
    <ul className={cn("mt-14 border-t md:mt-20", t.edge)}>
      {channels.map((channel) => (
        <li key={channel.code} className={cn("reveal flex items-stretch gap-3 border-b", t.edge)}>
          <a
            href={channel.href}
            target={channel.external ? "_blank" : undefined}
            rel={channel.external ? "noreferrer" : undefined}
            className={cn(
              /* The code lane is sized to the longest reading (MAIL) so the
                 labels start on the same line at every width. */
              "group grid min-w-0 flex-1 grid-cols-[3.5rem_minmax(0,1fr)_auto] items-center gap-3 py-5 transition-colors duration-300 md:grid-cols-[6rem_minmax(0,1fr)_auto] md:gap-8 md:py-6",
              t.hover,
            )}
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.28em] tabular text-coral">
              {channel.code}
            </span>

            <span className="flex min-w-0 items-center gap-3 md:gap-5">
              <channel.Icon className={cn("size-5 shrink-0", t.icon)} />
              <span className="min-w-0">
                <span className="block font-display text-xl leading-tight font-semibold tracking-[-0.03em] md:text-2xl">
                  {channel.label}
                </span>
                <span
                  className={cn(
                    "mt-1.5 block truncate font-mono text-[11px] tracking-[0.12em] tabular md:text-xs",
                    t.value,
                  )}
                >
                  {channel.value}
                </span>
              </span>
            </span>

            <ArrowUpRight
              aria-hidden
              className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>

          {channel.copyValue && (
            <CopyButton value={channel.copyValue} label={channel.label} className={t.copy} />
          )}
        </li>
      ))}
    </ul>
  );
}
