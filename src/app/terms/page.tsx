'use client';

import React, { useState, useEffect } from 'react';
import { AlertTriangle, FileText, Mail, Phone, Scale } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import Header from '@/components/home/Header';
import Footer from '@/components/home/Footer';
import {
  BODY, CARD, CONTAINER, CtaBand, HeroBand, OutlineLink, PAGE_MEDIA, SECTION,
  WhatsAppButton, CallButton, pageTheme,
} from '@/components/pages/design';

/**
 * Terms of Service (redesign batch 3, 2027-01-01) — presentation only.
 * Legal wording and entity name are unchanged from the previous page
 * (entity name confirmation is pending with Nitin); only the layout
 * (hero band, contents anchors, section cards) is new.
 */
interface LegalSection {
  id: string;
  title: string;
  blocks: Array<{ type: 'p' | 'ul'; text?: string; items?: string[] }>;
}

const SECTIONS: LegalSection[] = [
  { id: 'acceptance', title: '1. Acceptance of Terms', blocks: [{ type: 'p', text: 'By accessing and using the Autosys Sunergy Pvt. Ltd. website and services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.' }] },
  { id: 'services', title: '2. Services Provided', blocks: [
    { type: 'p', text: 'Autosys Sunergy Pvt. Ltd. provides industrial and commercial solar solutions including:' },
    { type: 'ul', items: ['Solar panel installation and maintenance', 'Energy consultation and system design', 'Equipment supply and procurement', 'Project management and commissioning', 'After-sales support and warranty services'] },
  ] },
  { id: 'user-responsibilities', title: '3. User Responsibilities', blocks: [
    { type: 'p', text: 'Users of our website and services agree to:' },
    { type: 'ul', items: ['Provide accurate and complete information', 'Maintain the confidentiality of account credentials', 'Use services only for lawful purposes', 'Respect intellectual property rights', 'Not engage in any activity that may harm our systems'] },
  ] },
  { id: 'payment-terms', title: '4. Payment Terms', blocks: [
    { type: 'ul', items: ['All prices are quoted in Indian Rupees (INR) unless otherwise specified', 'Payment schedules are defined in individual service agreements', 'Late payments may incur additional charges as specified in contracts', 'Refunds are subject to the terms of individual service agreements', 'We accept various payment methods including bank transfers and financing options'] },
  ] },
  { id: 'warranties', title: '5. Warranties and Guarantees', blocks: [
    { type: 'ul', items: ['Manufacturer warranties apply as per the panel/inverter datasheet and warranty card supplied with your order', 'Workmanship and performance terms are as specified in your signed proposal / contract', 'AMC scope and response process are as specified in your AMC agreement'] },
  ] },
  { id: 'limitation', title: '6. Limitation of Liability', blocks: [
    { type: 'p', text: 'In no event shall Autosys Sunergy be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from:' },
    { type: 'ul', items: ['Your use or inability to use our services', 'Unauthorized access to or alteration of your data', 'Statements or conduct of any third party on the service', 'Any other matter relating to the service'] },
  ] },
  { id: 'intellectual-property', title: '7. Intellectual Property', blocks: [
    { type: 'p', text: 'The content, organization, graphics, design, compilation, magnetic translation, digital conversion, and other matters related to the site are protected under applicable copyrights, trademarks, and other proprietary rights. All rights are reserved by Autosys Sunergy.' },
  ] },
  { id: 'termination', title: '8. Termination', blocks: [
    { type: 'p', text: 'We may terminate or suspend access to our service immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms. Upon termination, your right to use the service will cease immediately.' },
  ] },
  { id: 'governing-law', title: '9. Governing Law', blocks: [
    { type: 'p', text: 'These Terms shall be interpreted and governed by the laws of India. Any disputes arising under these terms shall be subject to the exclusive jurisdiction of the courts in Indore, Madhya Pradesh, India.' },
  ] },
  { id: 'privacy-policy', title: '10. Privacy Policy', blocks: [
    { type: 'p', text: 'Your privacy is important to us. Please review our Privacy Policy, which also governs your use of the service, to understand our practices.' },
  ] },
  { id: 'changes', title: '11. Changes to Terms', blocks: [
    { type: 'p', text: 'We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material, we will try to provide at least 30 days notice prior to any new terms taking effect.' },
  ] },
];

export default function TermsPage() {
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
            '@id': 'https://www.autosyssunergy.com/terms#webpage',
            url: 'https://www.autosyssunergy.com/terms',
            name: 'Terms of Use | Autosys Sunergy',
            description:
              'Terms for using the Autosys Sunergy Pvt. Ltd. website and industrial/commercial solar enquiry services, Indore. Home rooftop solar is handled by sister company Autosys Indore (autosyssolar.com). Call 8818880540.',
            inLanguage: 'en-IN',
            isPartOf: { '@id': 'https://www.autosyssunergy.com/#website' },
            about: { '@id': 'https://www.autosyssunergy.com/#organization' },
            hasPart: [
              ...SECTIONS.map((section) => ({
                '@type': 'WebPageElement',
                name: section.title,
                url: `https://www.autosyssunergy.com/terms#${section.id}`,
              })),
              {
                '@type': 'WebPageElement',
                name: 'Contact Information',
                url: 'https://www.autosyssunergy.com/terms#contact-information',
              },
            ],
          }),
        }}
      />
      <Header isScrolled={isScrolled} nonSticky={true} />
      <HeroBand
        eyebrow="Terms of Service"
        title={<>Please read these terms <span className="text-amber-300">carefully.</span></>}
        sub="Please read these terms carefully before using our services. Autosys Sunergy Pvt. Ltd., A-1/C, Pologround Industrial Area, Indore, Madhya Pradesh 452015."
        image={PAGE_MEDIA.engineers}
        imageAlt="Engineers reviewing an industrial solar installation"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <WhatsAppButton label="Ask us on WhatsApp" />
          <OutlineLink href="/privacy">Privacy Policy</OutlineLink>
        </div>
      </HeroBand>

      <section className={`${CONTAINER} ${SECTION}`}>
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <aside className={`lg:col-span-4 lg:sticky lg:top-28 ${CARD} ${t.card} p-6`}>
            <div className="flex items-center gap-3">
              <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${t.iconChip}`}>
                <Scale className="h-5 w-5" />
              </span>
              <h2 className={`text-lg font-black tracking-tight ${t.heading}`}>Contents</h2>
            </div>
            <nav aria-label="Terms of service contents" className="mt-4 space-y-1">
              {SECTIONS.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className={`flex min-h-[44px] items-center rounded-xl px-3 py-2.5 text-[15px] font-semibold transition ${isDay ? 'text-slate-700 hover:bg-blue-50 hover:text-blue-700' : 'text-slate-200 hover:bg-white/5 hover:text-blue-300'}`}
                >
                  {s.title}
                </a>
              ))}
              <a
                href="#contact-information"
                className={`flex min-h-[44px] items-center rounded-xl px-3 py-2.5 text-[15px] font-semibold transition ${isDay ? 'text-slate-700 hover:bg-blue-50 hover:text-blue-700' : 'text-slate-200 hover:bg-white/5 hover:text-blue-300'}`}
              >
                Contact Information
              </a>
            </nav>
            <div className="mt-6 rounded-2xl bg-slate-900 p-5">
              <p className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.16em] text-amber-300">
                <FileText className="h-4 w-4" /> Your agreement governs
              </p>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-300">
                Payment schedules, workmanship terms and AMC scope are as specified in your signed proposal,
                contract or AMC agreement.
              </p>
            </div>
          </aside>

          <div className="space-y-5 lg:col-span-8">
            {SECTIONS.map((s) => (
              <section key={s.id} id={s.id} className={`scroll-mt-28 ${CARD} ${t.card} p-6 sm:p-8`}>
                <h2 className={`flex items-center gap-2.5 text-xl font-black tracking-tight sm:text-2xl ${t.heading}`}>
                  {s.id === 'limitation' ? <AlertTriangle className="h-6 w-6 shrink-0 text-amber-500" /> : null}
                  {s.title}
                </h2>
                <div className="mt-4 space-y-4">
                  {s.blocks.map((b, i) =>
                    b.type === 'ul' ? (
                      <ul key={i} className="space-y-2.5">
                        {b.items?.map((item) => (
                          <li key={item} className={`flex gap-3 ${BODY} ${t.body}`}>
                            <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p key={i} className={`${BODY} ${t.body}`}>{b.text}</p>
                    ),
                  )}
                </div>
              </section>
            ))}
            <section id="contact-information" className="scroll-mt-28 rounded-2xl bg-slate-900 p-6 shadow-sm sm:p-8">
              <h2 className="text-xl font-black tracking-tight text-white sm:text-2xl">Contact Information</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-300 sm:text-base">
                If you have any questions about these Terms of Service, please contact us:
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
