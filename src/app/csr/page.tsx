'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, GraduationCap, HardHat, Leaf, Sprout, Users } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import Header from '@/components/home/Header';
import Footer from '@/components/home/Footer';
import {
  BODY, CARD, CONTAINER, CallButton, CtaBand, HeroBand, OutlineLink, PAGE_MEDIA,
  SECTION, SectionHead, SisterCompanyBlock, WhatsAppButton, pageTheme,
} from '@/components/pages/design';

/**
 * Responsibility & Community (redesign batch 3, 2027-01-01).
 * No initiative, date or photograph is claimed here until verified —
 * the focus areas below are the existing page content, presented visually.
 */
const FOCUS = [
  { icon: HardHat, image: PAGE_MEDIA.mounting, alt: 'Mounting structure being installed for an industrial solar plant', title: 'Safe work at industrial sites', desc: 'Safe installation practice on factory, warehouse and institutional roofs — structure, electrical and height work planned before the team goes up.' },
  { icon: Users, image: PAGE_MEDIA.engineers, alt: 'Engineers reviewing an industrial solar installation', title: 'Local employment & training', desc: 'Local technician employment and on-site training in Indore and across Madhya Pradesh, so skills stay in the region we serve.' },
  { icon: GraduationCap, image: PAGE_MEDIA.institutional, alt: 'Solar panels on an institutional campus building', title: 'Solar awareness', desc: 'Practical solar awareness for institutions and businesses — sizing, bills and net metering explained in plain terms before anyone signs.' },
  { icon: Leaf, image: PAGE_MEDIA.cleaning, alt: 'Technician cleaning solar panels on a rooftop plant', title: 'Responsible site practice', desc: 'Responsible material handling and site cleanliness during installation and every O&M visit after commissioning.' },
];

/**
 * ItemList schema from the same FOCUS array the page renders (no drift):
 * the four responsibility focus areas. No initiative, date or number is
 * claimed — verified-only rule, same as the visible page.
 */
const csrJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  '@id': 'https://www.autosyssunergy.com/csr#focus-areas',
  name: 'Responsibility & Community — Autosys Sunergy, Industrial & Commercial Solar, Indore',
  description:
    'Responsibility focus areas of Autosys Sunergy Pvt. Ltd., Indore for industrial and commercial solar in Madhya Pradesh: safe work at industrial sites, local employment and training, solar awareness, and responsible site practice. Community initiatives are published only when verified. Home rooftop solar is handled by sister company Autosys Indore (autosyssolar.com). Call 8818880540.',
  url: 'https://www.autosyssunergy.com/csr',
  isPartOf: { '@id': 'https://www.autosyssunergy.com/#website' },
  publisher: { '@id': 'https://www.autosyssunergy.com/#organization' },
  numberOfItems: FOCUS.length,
  itemListElement: FOCUS.map((f, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: f.title,
    description: f.desc,
    url: 'https://www.autosyssunergy.com/csr',
  })),
};

export default function CsrPage() {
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(csrJsonLd) }} />
      <Header isScrolled={isScrolled} nonSticky={true} />
      <HeroBand
        eyebrow="Responsibility & Community"
        title={<>Built safely, <span className="text-amber-300">rooted locally.</span></>}
        sub="Autosys Sunergy focuses on safe installation practice, local employment and practical solar awareness for businesses and institutions in Madhya Pradesh."
        image={PAGE_MEDIA.panel}
        imageAlt="Close view of solar panel rows in warm sunlight"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <WhatsAppButton label="Talk to our team" />
          <OutlineLink href="/about">About Autosys Sunergy</OutlineLink>
        </div>
      </HeroBand>

      <section className={`${CONTAINER} ${SECTION}`}>
        <SectionHead
          eyebrow="Focus areas"
          title="Where responsibility shows up in our work"
          sub="Four habits run through every industrial and commercial project we take on in Madhya Pradesh."
          theme={t}
        />
        <div className="grid gap-5 sm:grid-cols-2">
          {FOCUS.map((f) => (
            <article key={f.title} className={`group overflow-hidden ${CARD} ${t.card}`}>
              <div className="relative overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={f.image} alt={f.alt} loading="lazy" decoding="async" className="h-52 w-full object-cover transition duration-500 group-hover:scale-105" />
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1.5 text-[13px] font-bold text-slate-800">Generic illustration</span>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3">
                  <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${t.iconChip}`}>
                    <f.icon className="h-5 w-5" />
                  </span>
                  <h3 className={`text-lg font-black tracking-tight ${t.heading}`}>{f.title}</h3>
                </div>
                <p className={`mt-3 ${BODY} ${t.body}`}>{f.desc}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 grid overflow-hidden rounded-2xl bg-slate-900 shadow-sm lg:grid-cols-5">
          <div className="p-6 sm:p-8 lg:col-span-3">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-amber-300 ring-1 ring-white/15">
              <Sprout className="h-5 w-5" />
            </span>
            <h2 className="mt-4 text-2xl font-black tracking-tight text-white sm:text-3xl">Published only when verified</h2>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-slate-300 sm:text-base">
              Verified community initiatives will be published here with dates and photographs. Until then, this
              page states our focus areas plainly — no initiative, number or photograph is claimed without proof,
              the same rule we apply to project references and documents.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <WhatsAppButton label="WhatsApp 8818880540" />
              <OutlineLink href="/projects">See listed projects</OutlineLink>
            </div>
          </div>
          <div className="relative min-h-[240px] lg:col-span-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={PAGE_MEDIA.commercialRooftop} alt="Commercial building rooftop with solar panels" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
            <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1.5 text-[13px] font-bold text-slate-800">Generic illustration</span>
          </div>
        </div>

        <div className="mt-10"><SisterCompanyBlock theme={t} /></div>
        <p className={`mt-6 ${BODY} ${t.body}`}>
          Planning a plant for your facility?{' '}
          <Link href="/services" className="inline-flex min-h-[44px] items-center gap-1 font-semibold text-blue-700 underline underline-offset-4">
            See industrial &amp; commercial services <ArrowRight className="h-4 w-4" />
          </Link>
        </p>
      </section>

      <CtaBand
        title="Talk to our team"
        sub="Questions about a project, a site visit or working with us in Madhya Pradesh — call or WhatsApp and we will respond."
        footnote="Autosys Sunergy · A-1/C, Pologround Industrial Area, Indore 452015"
      >
        <WhatsAppButton />
        <CallButton outline />
        <OutlineLink href="/contact">Contact us</OutlineLink>
      </CtaBand>
      <Footer />
    </div>
  );
}
