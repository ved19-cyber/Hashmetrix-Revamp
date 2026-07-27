"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type ComponentType } from "react";
import {
  Check,
  Copy,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Share2,
  UserRoundPlus,
} from "lucide-react";
import { Facebook, Instagram, Linkedin, Youtube } from "@/components/site/brand-icons";
import { ActionLink } from "@/components/site/button";
import { CONTACT, SITE } from "@/lib/content";
import { cn } from "@/lib/utils";

type Channel = {
  /** The row's reading — a two-to-four letter code, set in mono. */
  code: string;
  label: string;
  meta: string;
  href: string;
  Icon: ComponentType<{ className?: string }>;
  external?: boolean;
  /** Present when the value is worth copying rather than only opening. */
  copyValue?: string;
};

const FOLLOW: Channel[] = [
  {
    code: "IG",
    label: "Instagram",
    meta: "@hashmetrik",
    href: "https://www.instagram.com/hashmetrik/",
    Icon: Instagram,
    external: true,
  },
  {
    code: "LI",
    label: "LinkedIn",
    meta: "/company/hash-metrik",
    href: "https://www.linkedin.com/company/hash-metrik/",
    Icon: Linkedin,
    external: true,
  },
  {
    code: "YT",
    label: "YouTube",
    meta: "@hashmetrik",
    href: "https://youtube.com/@hashmetrik?si=2B5vnwknXWZCygyA",
    Icon: Youtube,
    external: true,
  },
  {
    code: "FB",
    label: "Facebook",
    meta: "/hashmetrik",
    href: "https://www.facebook.com/share/1HW6VMsBoQ/?mibextid=wwXIfr",
    Icon: Facebook,
    external: true,
  },
];

const REACH: Channel[] = [
  { code: "WEB", label: "Website", meta: "hashmetrik.com", href: "/", Icon: Globe },
  {
    code: "TEL",
    label: "Call the team",
    meta: CONTACT.phoneDisplay,
    href: `tel:${CONTACT.phone}`,
    Icon: Phone,
    copyValue: CONTACT.phoneDisplay,
  },
  {
    code: "WA",
    label: "WhatsApp",
    meta: CONTACT.phoneDisplay,
    href: CONTACT.whatsapp,
    Icon: MessageCircle,
    external: true,
  },
  {
    code: "MAIL",
    label: "Email us",
    meta: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
    Icon: Mail,
    copyValue: CONTACT.email,
  },
  {
    code: "ALT",
    label: "Alternate inbox",
    meta: CONTACT.emailAlt,
    href: `mailto:${CONTACT.emailAlt}`,
    Icon: Mail,
    copyValue: CONTACT.emailAlt,
  },
  {
    code: "MAP",
    label: "Visit the studio",
    meta: "Hayathnagar, Hyderabad",
    href: `https://www.google.com/maps?q=${CONTACT.mapQuery}`,
    Icon: MapPin,
    external: true,
  },
];

const SITE_LINKS = [
  { label: "Services", href: "/#services" },
  { label: "Who we help", href: "/#audiences" },
  { label: "Why us", href: "/#why" },
  { label: "Contact", href: "/contact" },
];

const VCARD = [
  "BEGIN:VCARD",
  "VERSION:3.0",
  "N:;HashMetrik;;;",
  "FN:HashMetrik",
  "ORG:HashMetrik",
  "TITLE:PR & Digital Marketing Agency",
  `TEL;TYPE=WORK,VOICE:${CONTACT.phone}`,
  `EMAIL;TYPE=WORK:${CONTACT.email}`,
  `EMAIL;TYPE=WORK:${CONTACT.emailAlt}`,
  `URL:${SITE.url}`,
  "ADR;TYPE=WORK:;;Flat 501 Shakuntala Residency Anand Nagar Hayathnagar;Hyderabad;Telangana;501505;India",
  "END:VCARD",
].join("\r\n");

export function LinksHub() {
  const [copied, setCopied] = useState<string | null>(null);

  async function copy(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(value);
      window.setTimeout(() => setCopied((c) => (c === value ? null : c)), 2000);
    } catch {
      /* Clipboard unavailable — the row still opens the link on tap. */
    }
  }

  function saveContact() {
    const blob = new Blob([VCARD], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "hashmetrik.vcf";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  async function share() {
    const url = `${SITE.url}/links`;
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title: SITE.name, text: SITE.tagline, url });
        return;
      } catch {
        /* Dismissed — fall through to copying the link. */
      }
    }
    copy(url);
  }

  return (
    <div className="relative overflow-hidden bg-ink text-bone">
      <div aria-hidden className="pointer-events-none absolute inset-0 grain text-bone" />

      <div className="relative mx-auto w-full max-w-lg px-5 pt-14 pb-14 sm:px-6">
        {/* Identity */}
        <header className="rise text-center">
          <Image
            src="/logo-hm.png"
            alt=""
            width={80}
            height={80}
            priority
            className="mx-auto size-16 rounded-sheet object-cover"
          />
          <h1 className="mt-6 font-display text-4xl leading-none font-semibold tracking-[-0.04em] sm:text-5xl">
            HashMetrik
          </h1>
          <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.28em] text-bone/50">
            PR · Performance · SEO · Social
          </p>
          <p className="mx-auto mt-5 max-w-xs text-sm leading-relaxed text-bone/65">
            {SITE.tagline} Every way to reach the studio, in one place.
          </p>
        </header>

        {/* Primary action */}
        <div className="rise mt-9" style={{ animationDelay: "80ms" }}>
          <ActionLink href="/book" className="h-14 w-full">
            Book a free consultation
          </ActionLink>
        </div>

        {/* Utilities */}
        <div className="rise mt-3 grid grid-cols-2 gap-3" style={{ animationDelay: "140ms" }}>
          <button
            type="button"
            onClick={saveContact}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-sheet border border-ash-ink font-mono text-[11px] uppercase tracking-[0.2em] text-bone transition-colors hover:bg-bone hover:text-ink"
          >
            <UserRoundPlus aria-hidden className="size-4" />
            Save contact
          </button>
          <button
            type="button"
            onClick={share}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-sheet border border-ash-ink font-mono text-[11px] uppercase tracking-[0.2em] text-bone transition-colors hover:bg-bone hover:text-ink"
          >
            <Share2 aria-hidden className="size-4" />
            Share page
          </button>
        </div>

        <ChannelList
          title="Follow"
          channels={FOLLOW}
          copied={copied}
          onCopy={copy}
          delay={200}
        />
        <ChannelList title="Reach us" channels={REACH} copied={copied} onCopy={copy} delay={260} />

        <section className="rise mt-10" style={{ animationDelay: "320ms" }}>
          <h2 className="font-mono text-[10px] uppercase tracking-[0.32em] text-bone/40">
            On the site
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {SITE_LINKS.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="inline-flex h-10 items-center rounded-sheet border border-ash-ink px-4 text-sm text-bone/80 transition-colors hover:border-coral hover:text-coral"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <p className="mt-12 text-center font-mono text-[10px] uppercase tracking-[0.28em] text-bone/30">
          © {new Date().getFullYear()} HashMetrik · Hyderabad
        </p>
      </div>
    </div>
  );
}

function ChannelList({
  title,
  channels,
  copied,
  onCopy,
  delay,
}: {
  title: string;
  channels: Channel[];
  copied: string | null;
  onCopy: (value: string) => void;
  delay: number;
}) {
  return (
    <section className="rise mt-10" style={{ animationDelay: `${delay}ms` }}>
      <h2 className="font-mono text-[10px] uppercase tracking-[0.32em] text-bone/40">{title}</h2>

      <ul className="mt-4 space-y-2.5">
        {channels.map((channel) => (
          <li key={channel.code} className="group relative flex items-stretch">
            {/* The spine: coral at the top of the stack, gold at the bottom.
                It is the same scale the rest of the site is measured on,
                turned on its side for a single row. */}
            <span
              aria-hidden
              className="w-0.5 shrink-0 rounded-l-sheet bg-gradient-to-b from-coral to-gold opacity-60 transition-opacity group-hover:opacity-100"
            />

            <a
              href={channel.href}
              target={channel.external ? "_blank" : undefined}
              rel={channel.external ? "noreferrer" : undefined}
              className="flex min-w-0 flex-1 items-center gap-4 rounded-r-sheet border border-l-0 border-ash-ink bg-ink-2 px-4 py-3.5 transition-colors group-hover:border-coral/50 group-hover:bg-ink-2/60"
            >
              <channel.Icon className="size-5 shrink-0 text-bone/70 transition-colors group-hover:text-coral" />
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium">{channel.label}</span>
                <span className="block truncate text-xs text-bone/50">{channel.meta}</span>
              </span>
              <span className="shrink-0 font-mono text-[10px] tracking-[0.2em] text-bone/30">
                {channel.code}
              </span>
            </a>

            {channel.copyValue && (
              <button
                type="button"
                onClick={() => onCopy(channel.copyValue!)}
                className="ml-2 grid w-11 shrink-0 place-items-center rounded-sheet border border-ash-ink text-bone/60 transition-colors hover:border-coral hover:text-coral"
              >
                <span className="sr-only">Copy {channel.label}</span>
                {copied === channel.copyValue ? (
                  <Check aria-hidden className={cn("size-4 text-gold")} />
                ) : (
                  <Copy aria-hidden className="size-4" />
                )}
              </button>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
