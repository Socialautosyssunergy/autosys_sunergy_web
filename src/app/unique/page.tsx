'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, Calculator, CheckCircle2, Factory, Landmark, Package, Wrench } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import Header from '@/components/home/Header';
import Footer from '@/components/home/Footer';
import {
  BODY, CARD, CONTAINER, CallButton, CtaBand, HeroBand, OutlineLink, PAGE_MEDIA,
  SECTION, SectionHead, SisterCompanyBlock, WhatsAppButton, pageTheme,
} from '@/components/pages/design';

/**
 * Why Us (redesign batch 3, 2027-01-01). Claims kept to the existing page
 * and About-page facts: verified 28 projects / 8.59 MW only.
 */
const REASONS = [
  { icon: Factory, image: PAGE_MEDIA.factory, alt: 'Rooftop solar panels on an industrial factory building', title: 'Industrial & commercial rooftop EPC', desc: 'One team for design, structure, installation, net-metering support and maintenance — built for factories, warehouses, hospitals, schools and commercial buildings.', href: '/services', label: 'See services' },
  { icon: Wrench, image: PAGE_MEDIA.mounting, alt: 'Mounting structure being installed for an industrial solar plant', title: 'In-house structure focus', desc: 'Mounting-structure fabrication focus with 3-purlin design and anti-wind clamping for stability on industrial roofs.', href: '/gallery', label: 'See work areas' },
  { icon: Package, image: PAGE_MEDIA.inverter, alt: 'Solar inverter and electrical equipment in an industrial plant room', title: 'Panel & inverter distribution', desc: 'Solar panel and inverter distribution for projects and dealer partners, with rate and stock confirmed on enquiry.', href: '/products', label: 'See products' },
  { icon: CheckCircle2, image: PAGE_MEDIA.om, alt: 'Technician maintaining solar panels on a rooftop plant', title: 'O&M and AMC after commissioning', desc: 'Cleaning, generation monitoring, preventive maintenance and fault response — with scope fixed in the agreement, not left vague.', href: '/services/industrial-solar-maintenance', label: 'Maintenance services' },
];

const PROOF = [
  { value: '28', label: 'Projects on our client list', note: 'Factories, institutions & businesses' },
  { value: '8.59 MW', label: 'Combined listed capacity', note: 'Computed from the project list*' },
  { value: 'Indore, MP', label: 'Pologround Industrial Area', note: 'Serving Madhya Pradesh' },
  { value: 'EPC + O&M', label: 'Design to maintenance', note: 'Plus panel & inverter distribution' },
];

/**
 * ItemList schema from the same REASONS array the page renders (no drift):
 * the four in-house capabilities, each linked to its detail page. Verified
 * proof only (28 listed projects / 8.59 MW computed from the project list).
 */
const uniqueJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  '@id': 'https://www.autosyssunergy.com/unique#reasons',
  name: 'Why Businesses Choose Autosys Sunergy — Industrial & Commercial Solar, Indore',
  description:
    'Why factories, warehouses, hospitals and schools choose Autosys Sunergy Pvt. Ltd., Indore for industrial and commercial solar: in-house EPC, structure focus, panel and inverter distribution, and O&M/AMC. 28 listed projects, 8.59 MW combined listed capacity. Home rooftop solar is handled by sister company Autosys Indore (autosyssolar.com). Call 8818880540.',
  url: 'https://www.autosyssunergy.com/unique',
  isPartOf: { '@id': 'https://www.autosyssunergy.com/#website' },
  publisher: { '@id': 'https://www.autosyssunergy.com/#organization' },
  numberOfItems: REASONS.length,
  itemListElement: REASONS.map((r, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: r.title,
    description: r.desc,
    url: `https://www.autosyssunergy.com${r.href}`,
  })),
};

const DEALER_WA =
  'https://wa.me/918818880540?text=Hello%20Autosys%20Sunergy%2C%20I%20am%20a%20solar%20dealer%2Fvendor%20and%20want%20panel%2Finverter%20supply%20details.';

export default function UniquePage() {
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(uniqueJsonLd) }} />
      <Header isScrolled={isScrolled} nonSticky={true} />
      <HeroBand
        eyebrow="Why Autosys Sunergy"
        title={<>Why businesses <span className="text-amber-300">choose us.</span></>}
        sub="One accountable team from bill study to AMC — sized from your load and tariff, not from a package, with the maths shown before you sign."
        image={PAGE_MEDIA.warehouse}
        imageAlt="Solar panels across a large warehouse roof"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <WhatsAppButton label="Industrial enquiry on WhatsApp" />
          <OutlineLink href="/projects">See 28 listed projects</OutlineLink>
        </div>
      </HeroBand>

      <section className={`${CONTAINER} pt-10 sm:pt-14`}>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {PROOF.map((s) => (
            <div key={s.label} className={`${CARD} ${t.card} p-5 sm:p-6`}>
              <p className={`text-2xl font-black tracking-tight sm:text-3xl ${t.heading}`}>{s.value}</p>
              <p className={`mt-1 text-[15px] font-semibold ${t.heading}`}>{s.label}</p>
              <p className={`mt-1 text-[13px] leading-relaxed ${t.body}`}>{s.note}</p>
            </div>
          ))}
        </div>
        <p className={`mt-3 text-[13px] ${t.body}`}>*Capacity computed from the client-provided project list shown on the Projects page.</p>
      </section>

      <section className={`${CONTAINER} ${SECTION}`}>
        <SectionHead
          eyebrow="Four reasons"
          title="What stays in-house, stays accountable"
          sub="Design, structure, supply, installation, net metering and maintenance do not get handed between vendors — they stay with one team."
          theme={t}
        />
        <div className="grid gap-5 sm:grid-cols-2">
          {REASONS.map((r) => (
            <article key={r.title} className={`group overflow-hidden ${CARD} ${t.card}`}>
              <div className="relative overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={r.image} alt={r.alt} loading="lazy" decoding="async" className="h-52 w-full object-cover transition duration-500 group-hover:scale-105" />
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1.5 text-[13px] font-bold text-slate-800">Generic illustration</span>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3">
                  <span className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${t.iconChip}`}>
                    <r.icon className="h-5 w-5" />
                  </span>
                  <h3 className={`text-lg font-black leading-snug tracking-tight ${t.heading}`}>{r.title}</h3>
                </div>
                <p className={`mt-3 ${BODY} ${t.body}`}>{r.desc}</p>
                <Link href={r.href} className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-blue-600 px-4 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-600 hover:text-white">
                  {r.label} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl bg-slate-900 p-6 shadow-sm sm:p-8">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-amber-300 ring-1 ring-white/15">
              <Calculator className="h-5 w-5" />
            </span>
            <h3 className="mt-4 text-xl font-black tracking-tight text-white">Sized from your bill, not a package</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-slate-300">
              Capacity follows your load, tariff and roof. The proposal shows generation and payback estimates for
              your facility before you commit — share your monthly bill and roof area to start.
            </p>
            <div className="mt-6"><WhatsAppButton label="Share bill & roof area" /></div>
          </div>
          <div className={`${CARD} ${t.card} p-6 sm:p-8`}>
            <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${t.iconChip}`}>
              <Landmark className="h-5 w-5" />
            </span>
            <h3 className={`mt-4 text-xl font-black tracking-tight ${t.heading}`}>Net-metering liaison in MP</h3>
            <p className={`mt-2 ${BODY} ${t.body}`}>
              DISCOM net-metering application and meter process support in Madhya Pradesh is handled with the
              project, through to commissioning — not left for your team to chase.
            </p>
            <Link href="/certifications" className="mt-6 inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-blue-600 px-4 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-600 hover:text-white">
              Documents &amp; approvals <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="mt-10"><SisterCompanyBlock theme={t} /></div>
      </section>

      <CtaBand
        title="Industrial enquiry or dealer supply?"
        sub="Factories and institutions: share your bill and roof area. Dealers and vendors: ask for panel and inverter supply details."
        footnote="Autosys Sunergy · A-1/C, Pologround Industrial Area, Indore 452015"
      >
        <WhatsAppButton label="Industrial enquiry" />
        <WhatsAppButton href={DEALER_WA} label="Dealer enquiry" />
        <CallButton outline />
        <OutlineLink href="/contact">Contact form</OutlineLink>
      </CtaBand>
      <Footer />
    </div>
  );
}
