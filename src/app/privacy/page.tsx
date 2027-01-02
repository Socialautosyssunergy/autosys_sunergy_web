'use client';

import React, { useState, useEffect } from 'react';
import { Cookie, Database, Eye, Lock, Mail, Phone, RefreshCw, Shield, UserCheck, Users } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import Header from '@/components/home/Header';
import Footer from '@/components/home/Footer';
import {
  BODY, CARD, CONTAINER, CtaBand, HeroBand, OutlineLink, PAGE_MEDIA, SECTION,
  WhatsAppButton, CallButton, pageTheme, type PageTheme,
} from '@/components/pages/design';

/**
 * Privacy Policy (redesign batch 3, 2027-01-01) — presentation only.
 * Legal wording and entity name are unchanged from the previous page;
 * only the layout (hero band, contents anchors, section cards) is new.
 */
interface LegalSection {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  blocks: Array<{ type: 'p' | 'h3' | 'ul'; text?: string; items?: string[] }>;
}

const SECTIONS: LegalSection[] = [
  {
    id: 'introduction', icon: Shield, title: 'Introduction',
    blocks: [{ type: 'p', text: 'Autosys Sunergy Pvt. Ltd. ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.' }],
  },
  {
    id: 'information-we-collect', icon: Database, title: 'Information We Collect',
    blocks: [
      { type: 'h3', text: 'Personal Information' },
      { type: 'ul', items: ['Name and contact information (email, phone number, address)', 'Facility, roof and electricity-bill details you share for a solar proposal', 'Energy consumption data and utility bills', 'Payment and billing information', 'Communication preferences'] },
      { type: 'h3', text: 'Technical Information' },
      { type: 'ul', items: ['IP address and browser information', 'Website usage data and analytics', 'Cookies and tracking technologies', 'Device and operating system information'] },
    ],
  },
  {
    id: 'how-we-use', icon: Eye, title: 'How We Use Your Information',
    blocks: [{ type: 'ul', items: ['Provide solar installation services and customer support', 'Process payments and manage billing', 'Send service updates and maintenance notifications', 'Improve our website and services', 'Comply with legal obligations', 'Marketing communications (with your consent)'] }],
  },
  {
    id: 'information-sharing', icon: Users, title: 'Information Sharing and Disclosure',
    blocks: [
      { type: 'p', text: 'We do not sell, trade, or rent your personal information to third parties. We may share information in the following circumstances:' },
      { type: 'ul', items: ['With service providers who assist in our operations', 'To comply with legal requirements or court orders', 'To protect our rights and prevent fraud', 'In connection with a business transaction (merger, acquisition)', 'With your explicit consent'] },
    ],
  },
  {
    id: 'data-security', icon: Lock, title: 'Data Security',
    blocks: [
      { type: 'p', text: 'We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. These measures include:' },
      { type: 'ul', items: ['Encryption of sensitive data in transit and at rest', 'Regular security assessments and updates', 'Access controls and employee training', 'Secure data centers and infrastructure'] },
    ],
  },
  {
    id: 'your-rights', icon: UserCheck, title: 'Your Rights and Choices',
    blocks: [
      { type: 'p', text: 'You have the right to:' },
      { type: 'ul', items: ['Access and review your personal information', 'Request corrections to inaccurate data', 'Request deletion of your personal information', 'Opt-out of marketing communications', 'Object to certain processing activities', 'Data portability where applicable'] },
    ],
  },
  {
    id: 'cookies', icon: Cookie, title: 'Cookies and Tracking Technologies',
    blocks: [{ type: 'p', text: 'We use cookies and similar technologies to enhance your browsing experience, analyze website traffic, and understand visitor preferences. You can control cookie settings through your browser preferences.' }],
  },
  {
    id: 'policy-updates', icon: RefreshCw, title: 'Policy Updates',
    blocks: [{ type: 'p', text: 'We may update this Privacy Policy from time to time. We will notify you of any significant changes by posting the new policy on our website and updating the "Last updated" date.' }],
  },
];

function SectionCard({ section, theme }: { section: LegalSection; theme: PageTheme }) {
  return (
    <section id={section.id} className={`scroll-mt-28 ${CARD} ${theme.card} p-6 sm:p-8`}>
      <div className="flex items-center gap-3">
        <span className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${theme.iconChip}`}>
          <section.icon className="h-5 w-5" />
        </span>
        <h2 className={`text-xl font-black tracking-tight sm:text-2xl ${theme.heading}`}>{section.title}</h2>
      </div>
      <div className="mt-4 space-y-4">
        {section.blocks.map((b, i) => {
          if (b.type === 'h3') return <h3 key={i} className={`pt-1 text-[17px] font-black tracking-tight ${theme.heading}`}>{b.text}</h3>;
          if (b.type === 'ul') return (
            <ul key={i} className="space-y-2.5">
              {b.items?.map((item) => (
                <li key={item} className={`flex gap-3 ${BODY} ${theme.body}`}>
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          );
          return <p key={i} className={`${BODY} ${theme.body}`}>{b.text}</p>;
        })}
      </div>
    </section>
  );
}

export default function PrivacyPage() {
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
      {/* WebPage schema from the same SECTIONS the page renders (no drift,
          no legal wording changed): section anchors machine-readable for
          search/AI engines, sister-company line kept explicit. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            '@id': 'https://www.autosyssunergy.com/privacy#webpage',
            url: 'https://www.autosyssunergy.com/privacy',
            name: 'Privacy Policy | Autosys Sunergy',
            description:
              'How Autosys Sunergy Pvt. Ltd., Indore (industrial/commercial solar EPC) handles enquiry and website data. Home rooftop solar is handled by sister company Autosys Indore (autosyssolar.com). Call 8818880540.',
            inLanguage: 'en-IN',
            isPartOf: { '@id': 'https://www.autosyssunergy.com/#website' },
            about: { '@id': 'https://www.autosyssunergy.com/#organization' },
            hasPart: [
              ...SECTIONS.map((section) => ({
                '@type': 'WebPageElement',
                name: section.title,
                url: `https://www.autosyssunergy.com/privacy#${section.id}`,
              })),
              {
                '@type': 'WebPageElement',
                name: 'Contact Us',
                url: 'https://www.autosyssunergy.com/privacy#contact-us',
              },
            ],
          }),
        }}
      />
      <Header isScrolled={isScrolled} nonSticky={true} />
      <HeroBand
        eyebrow="Privacy Policy"
        title={<>Your information, <span className="text-amber-300">handled carefully.</span></>}
        sub="Your privacy is important to us. Learn how we collect, use, and protect your information. Autosys Sunergy Pvt. Ltd., A-1/C, Pologround Industrial Area, Indore, Madhya Pradesh 452015."
        image={PAGE_MEDIA.monitoring}
        imageAlt="Solar generation monitoring screens in a control room"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <WhatsAppButton label="Ask us on WhatsApp" />
          <OutlineLink href="/terms">Terms of Service</OutlineLink>
        </div>
      </HeroBand>

      <section className={`${CONTAINER} ${SECTION}`}>
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <aside className={`lg:col-span-4 lg:sticky lg:top-28 ${CARD} ${t.card} p-6`}>
            <h2 className={`text-lg font-black tracking-tight ${t.heading}`}>Contents</h2>
            <nav aria-label="Privacy policy contents" className="mt-4 space-y-1">
              {SECTIONS.map((s, i) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className={`flex min-h-[44px] items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-semibold transition ${isDay ? 'text-slate-700 hover:bg-blue-50 hover:text-blue-700' : 'text-slate-200 hover:bg-white/5 hover:text-blue-300'}`}
                >
                  <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[13px] font-black ${t.chip}`}>{i + 1}</span>
                  {s.title}
                </a>
              ))}
              <a
                href="#contact-us"
                className={`flex min-h-[44px] items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-semibold transition ${isDay ? 'text-slate-700 hover:bg-blue-50 hover:text-blue-700' : 'text-slate-200 hover:bg-white/5 hover:text-blue-300'}`}
              >
                <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[13px] font-black ${t.chip}`}>{SECTIONS.length + 1}</span>
                Contact Us
              </a>
            </nav>
            <div className="mt-6 rounded-2xl bg-slate-900 p-5">
              <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-amber-300">In short</p>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-300">
                We do not sell, trade, or rent your personal information to third parties. Details are in the
                sections on this page.
              </p>
            </div>
          </aside>

          <div className="space-y-5 lg:col-span-8">
            {SECTIONS.map((s) => <SectionCard key={s.id} section={s} theme={t} />)}
            <section id="contact-us" className="scroll-mt-28 rounded-2xl bg-slate-900 p-6 shadow-sm sm:p-8">
              <h2 className="text-xl font-black tracking-tight text-white sm:text-2xl">Contact Us</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-300 sm:text-base">
                If you have any questions about this Privacy Policy or our data practices, please contact us:
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a href="mailto:social@autosyssunergy.com" className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700">
                  <Mail className="h-4 w-4" /> social@autosyssunergy.com
                </a>
                <a href="tel:+918818880540" className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
                  <Phone className="h-4 w-4" /> +91 8818880540
                </a>
              </div>
            </section>
          </div>
        </div>
      </section>

      <CtaBand
        title="Planning a plant for your facility?"
        sub="Share your monthly electricity bill and roof area for a site-specific proposal. Dealer supply enquiries welcome."
        footnote="Autosys Sunergy · A-1/C, Pologround Industrial Area, Indore 452015"
      >
        <WhatsAppButton />
        <CallButton outline />
        <OutlineLink href="/contact">Industrial enquiry</OutlineLink>
      </CtaBand>
      <Footer />
    </div>
  );
}
