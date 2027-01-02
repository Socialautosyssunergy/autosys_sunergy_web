'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Building2, Factory, GraduationCap, Images, Wrench } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import Header from '@/components/home/Header';
import Footer from '@/components/home/Footer';
import { allProjects, formatCapacity } from '@/data/projects';
import {
  BODY, CARD, CONTAINER, CallButton, CtaBand, HeroBand, OutlineLink, PAGE_MEDIA,
  SECTION, SectionHead, SisterCompanyBlock, WhatsAppButton, pageTheme,
} from '@/components/pages/design';

/**
 * Gallery (redesign batch 3, 2027-01-01). Honesty: real facility photos
 * labelled with source; AI scenes generic, captioned as such, never a
 * named client's site. No DEMO placeholders.
 */
const FACILITY_PHOTOS = allProjects.filter((p) => p.facilityImage);

const GENERIC_SCENES = [
  { image: PAGE_MEDIA.factory, alt: 'Rooftop solar panels on an industrial factory building', title: 'Factory rooftops', desc: 'Industrial roofs sized around daytime load and sanctioned demand.' },
  { image: PAGE_MEDIA.warehouse, alt: 'Solar panels across a large warehouse roof', title: 'Warehouses & storage', desc: 'Large clear roofs turned into generation for logistics and processing.' },
  { image: PAGE_MEDIA.institutional, alt: 'Solar panels on an institutional campus building', title: 'Institutions & campuses', desc: 'Hospitals, schools and campuses planned around operating hours.' },
  { image: PAGE_MEDIA.mounting, alt: 'Mounting structure being installed for an industrial solar plant', title: 'Mounting structures', desc: 'Structure fabrication and installation built for industrial roofs.' },
  { image: PAGE_MEDIA.inverter, alt: 'Solar inverter and electrical equipment in an industrial plant room', title: 'Inverter rooms', desc: 'Inverter, protection and metering work inside the plant room.' },
  { image: PAGE_MEDIA.om, alt: 'Technician maintaining solar panels on a rooftop plant', title: 'O&M site visits', desc: 'Cleaning, monitoring and preventive maintenance after commissioning.' },
];

const WORK_TYPES = [
  { icon: Factory, title: 'Factory & warehouse rooftops', desc: 'On-grid, off-grid and hybrid plants for manufacturing and storage units.' },
  { icon: GraduationCap, title: 'Hospitals, schools & commercial buildings', desc: 'Institutional plants with proposal maths and AMC scope in writing.' },
  { icon: Building2, title: 'Structure & inverter-room work', desc: 'Mounting structure, electrical and net-metering scope handled in-house.' },
  { icon: Wrench, title: 'Operation, maintenance & AMC', desc: 'Scheduled cleaning, generation monitoring and fault response visits.' },
];

/**
 * ImageGallery schema from the same arrays the page renders (no drift):
 * facility photos carry their client/source caption, generic scenes are
 * named as generic illustrations so search/AI engines never attribute
 * them to a named client site.
 */
const galleryJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ImageGallery',
  '@id': 'https://www.autosyssunergy.com/gallery#gallery',
  name: 'Project Gallery — Autosys Sunergy, Industrial & Commercial Solar, Indore',
  description:
    'Industrial and commercial solar project gallery by Autosys Sunergy Pvt. Ltd., Indore: labelled client facility photos plus generic illustrations of factory, warehouse and institution work areas. Home rooftop solar is handled by sister company Autosys Indore (autosyssolar.com). Call 8818880540.',
  url: 'https://www.autosyssunergy.com/gallery',
  isPartOf: { '@id': 'https://www.autosyssunergy.com/#website' },
  publisher: { '@id': 'https://www.autosyssunergy.com/#organization' },
  associatedMedia: [
    ...FACILITY_PHOTOS.map((p) => ({
      '@type': 'ImageObject',
      contentUrl: p.facilityImage,
      name: `${p.client} facility, ${p.city}`,
      caption: `${p.client} (${p.sector}, ${p.location}, ${formatCapacity(p.capacityKw)}). ${p.mediaSource}`,
      representativeOfPage: false,
    })),
    ...GENERIC_SCENES.map((s) => ({
      '@type': 'ImageObject',
      contentUrl: s.image,
      name: `Generic illustration — ${s.title}`,
      caption: `Generic illustration, not a photograph of a named client site. ${s.alt}. ${s.desc}`,
      representativeOfPage: false,
    })),
  ],
};

export default function GalleryPage() {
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(galleryJsonLd) }} />
      <Header isScrolled={isScrolled} nonSticky={true} />
      <HeroBand
        eyebrow="Project Gallery"
        title={<>The kind of roofs <span className="text-amber-300">we build on.</span></>}
        sub="Real client facility photos are labelled with their source. The other scenes are generic illustrations of our work areas — verified project photographs are published only with client permission, so ask us for real references on WhatsApp."
        image={PAGE_MEDIA.commercialRooftop}
        imageAlt="Commercial building rooftop with solar panels"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <WhatsAppButton label="Ask for real references" />
          <OutlineLink href="/projects">See 28 listed projects</OutlineLink>
        </div>
      </HeroBand>

      <section className={`${CONTAINER} ${SECTION}`}>
        <SectionHead
          eyebrow="Client facilities"
          title="Real facilities from our project list"
          sub="These photographs come from the clients' own official websites and are labelled as such. Capacity and location are from our client-provided project list."
          theme={t}
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FACILITY_PHOTOS.map((p) => (
            <article key={p.slug} className={`group overflow-hidden ${CARD} ${t.card}`}>
              <div className="relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.facilityImage} alt={`${p.client} facility, ${p.city}`} loading="lazy" decoding="async" className="h-52 w-full object-cover transition duration-500 group-hover:scale-105" />
                <span className="absolute left-3 top-3 rounded-full bg-slate-950/75 px-3 py-1.5 text-[13px] font-bold text-white backdrop-blur-sm">
                  {formatCapacity(p.capacityKw)}
                </span>
              </div>
              <div className="p-5">
                <h3 className={`text-lg font-black tracking-tight ${t.heading}`}>{p.client}</h3>
                <p className={`mt-1 text-[15px] ${t.body}`}>{p.sector} · {p.location}</p>
                <p className={`mt-3 text-[13px] leading-relaxed ${t.body}`}>{p.mediaSource}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Link href={`/projects/${p.slug}`} className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700">
                    Project details <ArrowRight className="h-4 w-4" />
                  </Link>
                  {p.mediaSourceUrl ? (
                    <a href={p.mediaSourceUrl} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${isDay ? 'border-slate-300 text-slate-700 hover:border-blue-600 hover:text-blue-700' : 'border-white/20 text-slate-200 hover:border-blue-400'}`}>
                      Photo source <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
          <article className="flex flex-col justify-between overflow-hidden rounded-2xl bg-slate-900 p-6 shadow-sm">
            <div>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-amber-300 ring-1 ring-white/15">
                <Images className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-xl font-black tracking-tight text-white">More references on request</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-300">
                28 projects totalling 8.59 MW are on our client list. Tell us your sector and city and we will
                share the closest matching references we have permission to show.
              </p>
            </div>
            <div className="mt-6"><WhatsAppButton label="WhatsApp 8818880540" /></div>
          </article>
        </div>
      </section>

      <section className={`${CONTAINER} pb-4`}>
        <SectionHead
          eyebrow="Work areas"
          title="What our installations look like"
          sub="Generic illustrations of the work areas below — not photographs of named client sites."
          theme={t}
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GENERIC_SCENES.map((s) => (
            <figure key={s.title} className={`group overflow-hidden ${CARD} ${t.card}`}>
              <div className="relative overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.image} alt={s.alt} loading="lazy" decoding="async" className="h-48 w-full object-cover transition duration-500 group-hover:scale-105" />
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1.5 text-[13px] font-bold text-slate-800">Generic illustration</span>
              </div>
              <figcaption className="p-5">
                <h3 className={`text-lg font-black tracking-tight ${t.heading}`}>{s.title}</h3>
                <p className={`mt-1 text-[15px] leading-relaxed ${t.body}`}>{s.desc}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className={`${CONTAINER} ${SECTION}`}>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WORK_TYPES.map((w) => (
            <div key={w.title} className={`${CARD} ${t.card} p-6`}>
              <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${t.iconChip}`}>
                <w.icon className="h-5 w-5" />
              </span>
              <h3 className={`mt-4 text-[17px] font-black leading-snug tracking-tight ${t.heading}`}>{w.title}</h3>
              <p className={`mt-2 ${BODY} ${t.body}`}>{w.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-10"><SisterCompanyBlock theme={t} /></div>
      </section>

      <CtaBand
        title="Want references from your sector?"
        sub="Share your facility type, monthly electricity bill and roof area — we will respond with matching project references and a site-specific proposal."
        footnote="Autosys Sunergy · A-1/C, Pologround Industrial Area, Indore 452015"
      >
        <WhatsAppButton />
        <CallButton outline />
        <OutlineLink href="/contact">Request project references</OutlineLink>
      </CtaBand>
      <Footer />
    </div>
  );
}
