'use client';

/**
 * Shared visual system for the About / Careers / Contact redesign
 * (batch 1, 2027-01-01). Mirrors the homepage + services design done
 * the same day: slate/blue palette with amber accent, font-black
 * headings, rounded-2xl cards, max-w-7xl container, nothing below
 * 13px on mobile, tap targets >= 44px.
 *
 * Imagery: approved AI-generated generic industrial solar scenes
 * (warm grade), hosted on Sanity CDN. Generic scenes only — never
 * captioned as real client sites or real team members.
 */
import React from 'react';
import Link from 'next/link';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';

export const PAGE_MEDIA = {
  factory: 'https://cdn.sanity.io/images/qwykrhsh/production/6ee99f328f23901ef629634c9ebb2948971d1bb4-1600x900.webp',
  engineers: 'https://cdn.sanity.io/images/qwykrhsh/production/6b54eb5ecbb4648a6a1c37b05afeb6865d273b98-1600x900.webp',
  warehouse: 'https://cdn.sanity.io/images/qwykrhsh/production/c891ef057f9221a25c968295ba73d432b41048bf-1600x900.webp',
  panel: 'https://cdn.sanity.io/images/qwykrhsh/production/ae208de5f06bc29f4428fdbe978672d4ee8ca13c-1600x900.webp',
  om: 'https://cdn.sanity.io/images/qwykrhsh/production/4ff5cf36e8f6e2f48fb65d6f9ed99ff5ef4d7590-1600x900.webp',
  inverter: 'https://cdn.sanity.io/images/qwykrhsh/production/7d06600c739d3f1d97cedabd44a36e3679130e01-1600x900.webp',
  mounting: 'https://cdn.sanity.io/images/qwykrhsh/production/7af59dca941ad5ddb6df9e49b87fff8cb888f015-1600x900.webp',
  institutional: 'https://cdn.sanity.io/images/qwykrhsh/production/f532c19402609e6e4dd6d34c601912103849c760-1600x900.webp',
  commercialRooftop: 'https://cdn.sanity.io/images/qwykrhsh/production/073a2e676f62f5e692950eca13416c6f49ebc93a-1600x900.webp',
  monitoring: 'https://cdn.sanity.io/images/qwykrhsh/production/3dd0bca1640d4680c6c00448607715f899b7ab3c-1600x900.webp',
  cleaning: 'https://cdn.sanity.io/images/qwykrhsh/production/36b46901147559c6c645d41dc2a4b6850cfbb64e-1600x900.webp',
};

export const PHONE_DISPLAY = '8818880540';
export const PHONE_TEL = 'tel:+918818880540';
export const WHATSAPP_URL =
  'https://wa.me/918818880540?text=Hello%20Autosys%20Sunergy%2C%20I%20want%20an%20industrial%2Fcommercial%20solar%20enquiry.%0AFacility%20type%3A%20%0AMonthly%20electricity%20bill%3A%20%0ARoof%20area%3A%20%0ACity%3A%20';
export const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Autosys+Sunergy+A-1%2FC+Pologround+Industrial+Area+Indore+452015';
export const ADDRESS = 'A-1/C, Pologround Industrial Area, Indore 452015';

export interface PageTheme {
  bg: string;
  heading: string;
  body: string;
  card: string;
  chip: string;
  iconChip: string;
  band: string;
  divider: string;
}

export function pageTheme(isDay: boolean): PageTheme {
  return {
    bg: isDay ? 'bg-[#f7f9fc]' : 'bg-slate-950',
    heading: isDay ? 'text-slate-900' : 'text-white',
    body: isDay ? 'text-slate-600' : 'text-slate-300',
    card: isDay ? 'bg-white border-slate-200' : 'bg-white/5 border-white/10',
    chip: isDay ? 'bg-blue-50 text-blue-700' : 'bg-blue-500/15 text-blue-300',
    iconChip: isDay ? 'bg-blue-50 text-blue-700' : 'bg-blue-500/15 text-blue-300',
    band: isDay ? 'border-slate-200 bg-white' : 'border-white/10 bg-white/[0.03]',
    divider: isDay ? 'divide-slate-200' : 'divide-white/10',
  };
}

export const CONTAINER = 'mx-auto max-w-7xl px-4 sm:px-6 lg:px-8';
export const SECTION = 'py-10 sm:py-14 lg:py-16';
export const EYEBROW = 'text-[13px] font-bold uppercase tracking-[0.18em] text-blue-600';
export const H2 = 'text-[28px] font-black leading-tight tracking-tight sm:text-3xl lg:text-4xl';
export const BODY = 'text-[15px] leading-relaxed sm:text-base';
export const CARD = 'rounded-2xl border shadow-sm';

export function SectionHead({
  eyebrow,
  title,
  sub,
  theme,
  center = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  sub?: string;
  theme: PageTheme;
  center?: boolean;
}) {
  return (
    <div className={`mb-8 sm:mb-10 ${center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}`}>
      <p className={`${EYEBROW} mb-3`}>{eyebrow}</p>
      <h2 className={`${H2} ${theme.heading}`}>{title}</h2>
      {sub ? <p className={`${BODY} mt-3 ${theme.body}`}>{sub}</p> : null}
    </div>
  );
}

/** Image hero band used at the top of About / Careers / Contact. */
export function HeroBand({
  eyebrow,
  title,
  sub,
  image,
  imageAlt,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  sub: string;
  image: string;
  imageAlt: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-slate-900">
      <img
        src={image}
        alt={imageAlt}
        className="absolute inset-0 h-full w-full object-cover"
        loading="eager"
        fetchPriority="high"
        decoding="async"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/60 to-slate-900/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
      <div className={`${CONTAINER} relative py-12 sm:py-16 lg:py-20`}>
        <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[13px] font-bold uppercase tracking-[0.16em] text-amber-300 ring-1 ring-white/20 backdrop-blur-sm">
          {eyebrow}
        </p>
        <h1 className="max-w-3xl text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-slate-200 sm:mt-5 sm:text-lg">
          {sub}
        </p>
        {children ? <div className="mt-7">{children}</div> : null}
      </div>
    </section>
  );
}

export function CallButton({ outline = false }: { outline?: boolean }) {
  return (
    <a
      href={PHONE_TEL}
      className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition ${
        outline
          ? 'border border-white/40 text-white hover:bg-white/10'
          : 'bg-blue-600 text-white hover:bg-blue-700'
      }`}
    >
      <Phone className="h-4 w-4" /> Call {PHONE_DISPLAY}
    </a>
  );
}

export function WhatsAppButton({ href = WHATSAPP_URL, label = `WhatsApp ${PHONE_DISPLAY}` }: { href?: string; label?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
    >
      <MessageCircle className="h-4 w-4" /> {label}
    </a>
  );
}

export function OutlineLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
    >
      {children} <ArrowRight className="h-4 w-4" />
    </Link>
  );
}

/** Dark CTA band matching the services page closing block. */
export function CtaBand({
  title,
  sub,
  children,
  footnote,
}: {
  title: string;
  sub: string;
  children: React.ReactNode;
  footnote?: React.ReactNode;
}) {
  return (
    <section className={`${CONTAINER} pb-14 sm:pb-16`}>
      <div className="relative overflow-hidden rounded-3xl bg-slate-900 px-5 py-10 text-center sm:px-12 sm:py-12">
        <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue-600/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-amber-500/20 blur-3xl" />
        <div className="relative">
          <h2 className="mx-auto max-w-2xl text-[28px] font-black leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">
            {title}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-slate-300 sm:text-base">{sub}</p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">{children}</div>
          {footnote ? <p className="mt-6 text-[13px] leading-relaxed text-slate-400">{footnote}</p> : null}
        </div>
      </div>
    </section>
  );
}

/** Sister-company split block: Sunergy (commercial) vs AutoSys Indore (residential). */
export function SisterCompanyBlock({ theme }: { theme: PageTheme }) {
  return (
    <div className={`grid overflow-hidden ${CARD} ${theme.card} md:grid-cols-2`}>
      <div className="bg-slate-900 p-6 sm:p-8">
        <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-amber-300">You are here</p>
        <h3 className="mt-2 text-xl font-black tracking-tight text-white sm:text-2xl">Autosys Sunergy</h3>
        <p className="mt-2 text-[15px] leading-relaxed text-slate-300">
          Commercial &amp; industrial solar EPC and distribution — factories, warehouses, hospitals,
          schools and dealer supply, from Pologround Industrial Area, Indore.
        </p>
        <p className="mt-4 inline-flex rounded-full bg-white/10 px-3 py-1.5 text-[13px] font-semibold text-white ring-1 ring-white/20">
          autosyssunergy.com
        </p>
      </div>
      <div className="p-6 sm:p-8">
        <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-blue-600">Sister company</p>
        <h3 className={`mt-2 text-xl font-black tracking-tight sm:text-2xl ${theme.heading}`}>AutoSys Indore</h3>
        <p className={`mt-2 text-[15px] leading-relaxed ${theme.body}`}>
          Home rooftop solar and PM Surya Ghar subsidy enquiries are handled by our sister company,
          AutoSys Indore — so your enquiry reaches the right team first time.
        </p>
        <a
          href="https://www.autosyssolar.com"
          className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-blue-600 px-5 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-600 hover:text-white"
        >
          Visit autosyssolar.com <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
