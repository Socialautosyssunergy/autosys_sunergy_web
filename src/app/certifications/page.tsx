'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, BadgeCheck, ClipboardCheck, FileText, Landmark, Package, ShieldCheck } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import Header from '@/components/home/Header';
import Footer from '@/components/home/Footer';
import {
  BODY, CARD, CONTAINER, CallButton, CtaBand, HeroBand, OutlineLink, PAGE_MEDIA,
  SECTION, SectionHead, SisterCompanyBlock, WhatsAppButton, pageTheme,
} from '@/components/pages/design';

/**
 * Certifications (redesign batch 3, 2027-01-01). No certificate is claimed
 * here that has not been verified from the issuing authority — documents
 * are shared at proposal / vendor-registration stage, as before.
 */
const DOCUMENTS = [
  { icon: FileText, title: 'Company & GST documents', desc: 'For vendor registration with your purchase and compliance team.', when: 'Shared at proposal stage' },
  { icon: Package, title: 'Distribution authorisations', desc: 'Panel and inverter distribution authorisations, where applicable to your order.', when: 'Shared where applicable' },
  { icon: Landmark, title: 'DISCOM net-metering support', desc: 'Net-metering application and liaison process support in Madhya Pradesh, handled with the project.', when: 'Part of project scope' },
  { icon: ShieldCheck, title: 'Quality & safety documentation', desc: 'Quality and safety documentation for site work, shared on request.', when: 'Shared on request' },
];

const STEPS = [
  { step: '01', title: 'Tell us what your process needs', desc: 'Vendor-registration form, document checklist or tender requirement — share it on WhatsApp or email.' },
  { step: '02', title: 'We share the verified set', desc: 'Only documents verified from the issuing authority are listed or shared — nothing is claimed without proof.' },
  { step: '03', title: 'Proposal with documents attached', desc: 'Your site-specific proposal carries the company documents your team needs to approve us as a vendor.' },
];

// ItemList built from the same DOCUMENTS array the page renders, so the
// structured data can never claim a document the visible page does not.
// No certificate/empanelment is named here — verified-only rule above.
const documentsJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  '@id': 'https://www.autosyssunergy.com/certifications#documents',
  name: 'Autosys Sunergy vendor-registration documents',
  description:
    'Documents Autosys Sunergy (industrial and commercial solar EPC, Indore) shares at proposal and vendor-registration stage. Home rooftop solar stays with sister company AutoSys Indore (autosyssolar.com). Call 8818880540.',
  url: 'https://www.autosyssunergy.com/certifications',
  numberOfItems: DOCUMENTS.length,
  itemListElement: DOCUMENTS.map((doc, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: doc.title,
    description: `${doc.desc} ${doc.when}.`,
  })),
};

export default function CertificationsPage() {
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(documentsJsonLd) }} />
      <Header isScrolled={isScrolled} nonSticky={true} />
      <HeroBand
        eyebrow="Certifications & Approvals"
        title={<>Documents your purchase team <span className="text-amber-300">can verify.</span></>}
        sub="Certification and empanelment documents are shared with clients during the proposal and vendor-registration stage. This page lists only what we can verify from the issuing authority — no badge is claimed without proof."
        image={PAGE_MEDIA.engineers}
        imageAlt="Engineers reviewing an industrial solar installation"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <WhatsAppButton label="Request documents on WhatsApp" />
          <OutlineLink href="/contact">Request documents</OutlineLink>
        </div>
      </HeroBand>

      <section className={`${CONTAINER} ${SECTION}`}>
        <SectionHead
          eyebrow="What we share"
          title="The document set, by stage"
          sub="Four document groups cover most vendor-registration and proposal requirements for industrial and commercial solar in Madhya Pradesh."
          theme={t}
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {DOCUMENTS.map((d) => (
            <div key={d.title} className={`${CARD} ${t.card} flex flex-col p-6`}>
              <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${t.iconChip}`}>
                <d.icon className="h-5 w-5" />
              </span>
              <h3 className={`mt-4 text-[17px] font-black leading-snug tracking-tight ${t.heading}`}>{d.title}</h3>
              <p className={`mt-2 flex-1 ${BODY} ${t.body}`}>{d.desc}</p>
              <span className={`mt-4 inline-flex w-fit rounded-full px-3 py-1.5 text-[13px] font-bold ${t.chip}`}>{d.when}</span>
            </div>
          ))}
        </div>

        <div className="mt-10 grid overflow-hidden rounded-2xl bg-slate-900 shadow-sm lg:grid-cols-5">
          <div className="relative min-h-[240px] lg:col-span-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={PAGE_MEDIA.monitoring} alt="Solar generation monitoring screens in a control room" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
            <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1.5 text-[13px] font-bold text-slate-800">Generic illustration</span>
          </div>
          <div className="p-6 sm:p-8 lg:col-span-3">
            <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-amber-300">How it works</p>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-white sm:text-3xl">From checklist to approved vendor</h2>
            <ol className="mt-6 space-y-5">
              {STEPS.map((s) => (
                <li key={s.step} className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-sm font-black text-amber-300 ring-1 ring-white/15">{s.step}</span>
                  <div>
                    <h3 className="text-[17px] font-black tracking-tight text-white">{s.title}</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-slate-300">{s.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className={`mt-10 grid gap-5 ${CARD} ${t.card} p-6 sm:p-8 md:grid-cols-3`}>
          {[
            { icon: BadgeCheck, title: 'Verified only', desc: 'This page will list only documents verified from the issuing authority.' },
            { icon: ClipboardCheck, title: 'Proposal-ready', desc: 'Documents travel with your proposal, so approval does not wait on paperwork.' },
            { icon: Landmark, title: 'MP net metering', desc: 'DISCOM process support in Madhya Pradesh is part of the project, not an extra.' },
          ].map((x) => (
            <div key={x.title} className="flex gap-4">
              <span className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${t.iconChip}`}>
                <x.icon className="h-5 w-5" />
              </span>
              <div>
                <h3 className={`text-[17px] font-black tracking-tight ${t.heading}`}>{x.title}</h3>
                <p className={`mt-1 ${BODY} ${t.body}`}>{x.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10"><SisterCompanyBlock theme={t} /></div>
        <p className={`mt-6 ${BODY} ${t.body}`}>
          Looking for project proof instead?{' '}
          <Link href="/projects" className="inline-flex min-h-[44px] items-center gap-1 font-semibold text-blue-700 underline underline-offset-4">
            See the 28 listed projects <ArrowRight className="h-4 w-4" />
          </Link>
        </p>
      </section>

      <CtaBand
        title="Need our documents for vendor registration?"
        sub="Send your checklist on WhatsApp and we will share the verified document set with your proposal."
        footnote="Autosys Sunergy · A-1/C, Pologround Industrial Area, Indore 452015"
      >
        <WhatsAppButton />
        <CallButton outline />
        <OutlineLink href="/contact">Request documents</OutlineLink>
      </CtaBand>
      <Footer />
    </div>
  );
}
