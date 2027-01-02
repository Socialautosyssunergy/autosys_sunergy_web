'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Factory,
  FileText,
  GraduationCap,
  Package,
  ShieldCheck,
  Warehouse,
  Wrench,
  Zap,
} from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import Header from '@/components/home/Header';
import Footer from '@/components/home/Footer';
import { companyProfile } from '@/data/company/profile';
import {
  ADDRESS,
  BODY,
  CARD,
  CONTAINER,
  CallButton,
  CtaBand,
  HeroBand,
  OutlineLink,
  PAGE_MEDIA,
  SECTION,
  SectionHead,
  SisterCompanyBlock,
  WhatsAppButton,
  pageTheme,
} from '@/components/pages/design';

// Verified numbers only: 28 projects and 8.59 MW are computed from the
// client-provided project list in src/data/projects.ts (8,585.5 kW).
const STATS = [
  { value: '28', label: 'Projects on our client list', note: 'Factories, institutions & businesses' },
  { value: '8.59 MW', label: 'Combined listed capacity', note: 'Computed from the project list*' },
  { value: 'Indore, MP', label: 'Pologround Industrial Area', note: 'Serving Madhya Pradesh' },
  { value: 'EPC + O&M', label: 'Design to maintenance', note: 'Plus panel & inverter distribution' },
];

const WHO_WE_SERVE = [
  {
    icon: Factory,
    image: PAGE_MEDIA.factory,
    imageAlt: 'Rooftop solar panels on an industrial factory building',
    title: 'Factories & Plants',
    desc: 'Daytime load matched to generation, so the plant you pay for is the plant your bill can use.',
    points: ['Bill & load study first', 'Structure built for industrial roofs'],
  },
  {
    icon: Warehouse,
    image: PAGE_MEDIA.warehouse,
    imageAlt: 'Solar panels across a large warehouse roof',
    title: 'Warehouses & Cold Storage',
    desc: 'Large, clear roofs turned into generation assets for storage, logistics and processing units.',
    points: ['Large-roof layouts', 'Net metering handled in MP'],
  },
  {
    icon: GraduationCap,
    image: PAGE_MEDIA.institutional,
    imageAlt: 'Solar panels on an institutional campus building',
    title: 'Hospitals, Schools & Institutions',
    desc: 'Plants sized around operating hours and sanctioned load, with maintenance scope in writing.',
    points: ['Proposal with payback maths', 'AMC / O&M after commissioning'],
  },
  {
    icon: Package,
    image: PAGE_MEDIA.panel,
    imageAlt: 'Close view of solar panel rows in warm sunlight',
    title: 'Dealers & EPC Partners',
    desc: 'Panels, inverters and structures supplied to dealer partners and vendors across Madhya Pradesh.',
    points: ['Bulk & trade enquiry', 'Rate and stock confirmed on enquiry'],
  },
];

const WHAT_WE_DO = [
  {
    icon: Factory,
    image: PAGE_MEDIA.mounting,
    imageAlt: 'Mounting structure being installed for an industrial solar plant',
    title: 'Industrial Solar EPC',
    desc: 'Survey, design, supply, installation and commissioning for on-grid, off-grid and hybrid plants.',
    href: '/services/industrial-ongrid-rooftop',
    linkLabel: 'Industrial services',
  },
  {
    icon: Building2,
    image: PAGE_MEDIA.commercialRooftop,
    imageAlt: 'Commercial building rooftop with solar panels',
    title: 'Commercial & Institutional Solar',
    desc: 'Rooftop plants for commercial buildings, hospitals, schools and corporate facilities.',
    href: '/services/corporate-ongrid-rooftop',
    linkLabel: 'Commercial services',
  },
  {
    icon: Wrench,
    image: PAGE_MEDIA.om,
    imageAlt: 'Technician maintaining solar panels on a rooftop plant',
    title: 'O&M / AMC Support',
    desc: 'Scheduled cleaning, generation monitoring, preventive maintenance and fault response.',
    href: '/services/industrial-solar-maintenance',
    linkLabel: 'Maintenance services',
  },
  {
    icon: Package,
    image: PAGE_MEDIA.inverter,
    imageAlt: 'Solar inverter and electrical equipment in an industrial plant room',
    title: 'Trading & Distribution',
    desc: 'Authorised distribution supply of panels and inverters for projects and dealer partners.',
    href: '/products',
    linkLabel: 'See products',
  },
];

const PROCESS = [
  {
    step: '01',
    title: 'Bill & Site Study',
    desc: 'We study your monthly electricity bill, sanctioned load, daytime consumption and available roof or ground area.',
  },
  {
    step: '02',
    title: 'Design & Proposal',
    desc: 'Plant size, structure, panel and inverter selection — with generation and payback estimates for your facility.',
  },
  {
    step: '03',
    title: 'Supply & Installation',
    desc: 'Panels, inverters and mounting structures supplied and installed, including civil and electrical work in scope.',
  },
  {
    step: '04',
    title: 'Net Metering',
    desc: 'DISCOM net-metering application and liaison support in Madhya Pradesh, through to meter and commissioning.',
  },
  {
    step: '05',
    title: 'O&M / AMC',
    desc: 'Cleaning, monitoring, preventive maintenance and fault response, with scope fixed in the agreement.',
  },
];

const WHY_US = [
  {
    title: 'Sized from your bill, not a package',
    desc: 'Capacity follows your load, tariff and roof — the proposal shows the maths before you sign.',
  },
  {
    title: '3-purlin mounting structure',
    desc: 'Mounting designed for stability on industrial roofs, with anti-wind clamping for weather resistance.',
  },
  {
    title: 'Net-metering liaison in MP',
    desc: 'DISCOM application and meter process support handled with the project, not left to you.',
  },
  {
    title: 'Diagnostics after commissioning',
    desc: 'Thermal image scanning and generation monitoring help catch faults before they cost units.',
  },
  {
    title: 'One team, survey to AMC',
    desc: 'Design, supply, installation and maintenance stay with one accountable partner.',
  },
  {
    title: 'Documents shared at proposal stage',
    desc: 'Company documents, distribution authorisations and project references are shared during proposal and vendor registration.',
  },
];

/**
 * ItemList schema from the same WHAT_WE_DO array the page renders (no
 * drift): the four capability areas, each linked to its detail page.
 * Verified proof only — 28 projects / 8.59 MW from the published list.
 */
const aboutJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  '@id': 'https://www.autosyssunergy.com/about#what-we-do',
  name: 'About Autosys Sunergy — What We Do, Industrial & Commercial Solar, Indore',
  description:
    'Autosys Sunergy Pvt. Ltd., A-1/C, Pologround Industrial Area, Indore 452015 — industrial solar EPC, commercial and institutional solar, O&M/AMC support, and trading and distribution for factories, warehouses, hospitals and schools in Madhya Pradesh. 28 projects and 8.59 MW on the published project list. Home rooftop solar is handled by sister company AutoSys Indore (autosyssolar.com). Call 8818880540.',
  url: 'https://www.autosyssunergy.com/about',
  isPartOf: { '@id': 'https://www.autosyssunergy.com/#website' },
  publisher: { '@id': 'https://www.autosyssunergy.com/#organization' },
  numberOfItems: WHAT_WE_DO.length,
  itemListElement: WHAT_WE_DO.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.title,
    description: item.desc,
    url: `https://www.autosyssunergy.com${item.href}`,
  })),
};

export default function AboutPage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { isDay } = useTheme();
  const t = pageTheme(isDay);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className={`min-h-screen ${t.bg}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }} />
      <Header isScrolled={isScrolled} nonSticky={true} />

      <HeroBand
        eyebrow="About Autosys Sunergy"
        title={
          <>
            Industrial solar, engineered <span className="text-amber-300">around your bill.</span>
          </>
        }
        sub={`${companyProfile.tagline} — solar plants for factories, warehouses, hospitals and schools in Indore and across Madhya Pradesh.`}
        image={PAGE_MEDIA.factory}
        imageAlt="Rooftop solar plant on an industrial facility in warm evening light"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <CallButton />
          <WhatsAppButton />
          <OutlineLink href="/projects">See Projects</OutlineLink>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/20 backdrop-blur-sm sm:p-5"
            >
              <p className="text-2xl font-black tracking-tight text-white sm:text-3xl">{stat.value}</p>
              <p className="mt-1 text-sm font-semibold leading-snug text-slate-100">{stat.label}</p>
              <p className="mt-0.5 text-[13px] leading-snug text-slate-300">{stat.note}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-[13px] text-slate-300">
          *8.59 MW is the sum of capacities on our published project list (28 projects) — see{' '}
          <Link href="/projects" className="font-semibold text-white underline">
            Projects
          </Link>
          .
        </p>
      </HeroBand>

      {/* Who we serve */}
      <section className={`${CONTAINER} ${SECTION}`}>
        <SectionHead
          eyebrow="Who we serve"
          title="Built for business roofs, not home rooftops."
          sub="Autosys Sunergy is the commercial and industrial arm. Every enquiry starts with facility type, monthly bill and roof area — that is what decides plant size."
          theme={t}
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHO_WE_SERVE.map((item) => (
            <article key={item.title} className={`group flex flex-col overflow-hidden ${CARD} ${t.card} transition hover:shadow-lg`}>
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
                <span className="absolute bottom-3 left-3 flex h-11 w-11 items-center justify-center rounded-xl bg-white/95 text-blue-700 shadow-md">
                  <item.icon className="h-5 w-5" />
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className={`text-lg font-bold leading-snug ${t.heading}`}>{item.title}</h3>
                <p className={`mt-2 text-sm leading-relaxed ${t.body}`}>{item.desc}</p>
                <ul className="mt-4 space-y-2">
                  {item.points.map((point) => (
                    <li key={point} className={`flex gap-2 text-sm leading-snug ${t.body}`}>
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" /> {point}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* What we do */}
      <section className={`border-y ${t.band}`}>
        <div className={`${CONTAINER} ${SECTION}`}>
          <SectionHead
            eyebrow="What we do"
            title="One partner, survey to AMC."
            sub="EPC, maintenance and distribution under one roof at Pologround Industrial Area — pick the scope that fits your facility."
            theme={t}
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHAT_WE_DO.map((item) => (
              <article key={item.title} className={`group flex flex-col overflow-hidden ${CARD} ${t.card} transition hover:shadow-lg`}>
                <Link href={item.href} className="relative block aspect-[16/10] overflow-hidden bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-5">
                  <span className={`mb-3 flex h-11 w-11 items-center justify-center rounded-xl ${t.iconChip}`}>
                    <item.icon className="h-5 w-5" />
                  </span>
                  <h3 className={`text-lg font-bold leading-snug ${t.heading}`}>{item.title}</h3>
                  <p className={`mt-2 text-sm leading-relaxed ${t.body}`}>{item.desc}</p>
                  <Link
                    href={item.href}
                    className="mt-auto inline-flex min-h-[44px] items-center gap-1.5 pt-4 text-sm font-semibold text-blue-700 hover:text-blue-800"
                  >
                    {item.linkLabel} <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Process timeline */}
      <section className={`${CONTAINER} ${SECTION}`}>
        <SectionHead
          eyebrow="How we work"
          title="From electricity bill to net-metered plant."
          sub="How an industrial project moves with us — five clear stages, each with its scope defined before the next begins."
          theme={t}
        />
        <ol className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
          <span aria-hidden="true" className="absolute left-0 right-0 top-6 hidden h-0.5 bg-gradient-to-r from-blue-200 via-blue-400 to-amber-400 lg:block" />
          {PROCESS.map((item) => (
            <li key={item.step} className={`relative ${CARD} ${t.card} p-5`}>
              <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-slate-900 text-sm font-black tracking-widest text-amber-300 ring-4 ring-[#f7f9fc]">
                {item.step}
              </span>
              <h3 className={`mt-4 text-base font-bold leading-snug ${t.heading}`}>{item.title}</h3>
              <p className={`mt-2 text-sm leading-relaxed ${t.body}`}>{item.desc}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Why us + vision/mission */}
      <section className={`border-y ${t.band}`}>
        <div className={`${CONTAINER} ${SECTION}`}>
          <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
            <div className="relative overflow-hidden rounded-3xl shadow-lg">
              <img
                src={PAGE_MEDIA.engineers}
                alt="Engineers inspecting rooftop solar panels at an industrial facility"
                className="aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-full lg:min-h-[560px]"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 to-transparent p-5 pt-16 sm:p-6">
                <p className="flex items-center gap-2 text-sm font-bold text-white">
                  <ShieldCheck className="h-5 w-5 text-amber-300" /> Proposal, scope and AMC — in writing
                </p>
                <p className="mt-1 text-[13px] leading-relaxed text-slate-200">
                  Payback is calculated from your tariff in the proposal, not advertised as a promise.
                </p>
              </div>
            </div>
            <div>
              <SectionHead
                eyebrow="Why Autosys Sunergy"
                title="Engineering detail, stated plainly."
                theme={t}
              />
              <ul className="-mt-2 grid gap-3 sm:grid-cols-2">
                {WHY_US.map((item) => (
                  <li key={item.title} className={`${CARD} ${t.card} p-4 sm:p-5`}>
                    <p className={`flex gap-2 text-[15px] font-bold leading-snug ${t.heading}`}>
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" /> {item.title}
                    </p>
                    <p className={`mt-2 text-sm leading-relaxed ${t.body}`}>{item.desc}</p>
                  </li>
                ))}
              </ul>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-slate-900 p-5">
                  <p className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.16em] text-amber-300">
                    <Zap className="h-4 w-4" /> Our vision
                  </p>
                  <p className="mt-2 text-[15px] leading-relaxed text-slate-200">{companyProfile.vision}</p>
                </div>
                <div className={`rounded-2xl border p-5 ${t.card}`}>
                  <p className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.16em] text-blue-600">
                    <FileText className="h-4 w-4" /> Our mission
                  </p>
                  <p className={`mt-2 text-[15px] leading-relaxed ${t.body}`}>{companyProfile.mission}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sister company + documents */}
      <section className={`${CONTAINER} ${SECTION}`}>
        <SectionHead
          eyebrow="Two companies, clear routes"
          title="Right enquiry, right team."
          theme={t}
        />
        <SisterCompanyBlock theme={t} />
        <div className={`mt-5 flex flex-col gap-4 ${CARD} ${t.card} p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6`}>
          <div>
            <h3 className={`text-lg font-bold ${t.heading}`}>Documents &amp; references</h3>
            <p className={`${BODY} mt-1 max-w-2xl ${t.body}`}>
              Company documents, distribution authorisations and project references are shared during
              proposal and vendor-registration stage. Office: {ADDRESS}.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <Link
              href="/certifications"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-blue-600 px-5 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-600 hover:text-white"
            >
              Certifications <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Industrial Enquiry
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        title="Planning a plant for your facility?"
        sub="Share your monthly electricity bill and roof area — we will size the plant and prepare a site-specific proposal."
        footnote={
          <>
            Home rooftop solar or PM Surya Ghar subsidy? Visit our sister company{' '}
            <a href="https://www.autosyssolar.com" className="font-semibold text-white underline">
              AutoSys Indore (autosyssolar.com)
            </a>
            .
          </>
        }
      >
        <WhatsAppButton />
        <CallButton outline />
        <OutlineLink href="/projects">Project References</OutlineLink>
      </CtaBand>

      <Footer />
    </div>
  );
}
