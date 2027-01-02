'use client';

import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Clock,
  Factory,
  IndianRupee,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Ruler,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import Header from '@/components/home/Header';
import Footer from '@/components/home/Footer';
import ContactForm from '@/components/contact/ContactForm';
import {
  ADDRESS,
  BODY,
  CARD,
  CONTAINER,
  CtaBand,
  HeroBand,
  MAPS_URL,
  PAGE_MEDIA,
  PHONE_TEL,
  SECTION,
  SectionHead,
  SisterCompanyBlock,
  pageTheme,
} from '@/components/pages/design';

const EMAIL = 'social@autosyssunergy.com';
const WHATSAPP_URL =
  'https://wa.me/918818880540?text=Hello%20Autosys%20Sunergy%2C%20I%20want%20an%20industrial%2Fcommercial%20solar%20enquiry.%0AFacility%20type%3A%20%0AMonthly%20electricity%20bill%3A%20%0ARoof%20area%3A%20%0ACity%3A%20';

const SHARE_ITEMS = [
  {
    icon: Factory,
    title: 'Facility type',
    desc: 'Factory, warehouse, hospital, school, commercial building — or dealer / bulk supply.',
  },
  {
    icon: IndianRupee,
    title: 'Monthly electricity bill',
    desc: 'Your average monthly bill and sanctioned load decide the right plant size.',
  },
  {
    icon: Ruler,
    title: 'Roof or ground area',
    desc: 'Available shadow-free area, in sq. ft. or approximate dimensions.',
  },
  {
    icon: MapPin,
    title: 'City / location',
    desc: 'Where the plant will be installed — we serve Indore and Madhya Pradesh.',
  },
];

const NEXT_STEPS = [
  {
    step: '01',
    title: 'You share four things',
    desc: 'Facility type, monthly bill, roof area and city — by form, call or WhatsApp.',
  },
  {
    step: '02',
    title: 'We size the plant',
    desc: 'Capacity, layout and a site-specific proposal with generation and payback estimates.',
  },
  {
    step: '03',
    title: 'Site survey & scope',
    desc: 'Roof, structure and electrical check, then scope and net-metering process in writing.',
  },
];

const FAQS = [
  {
    q: 'I want solar for my home. Is this the right place?',
    a: 'Home rooftop solar and PM Surya Ghar subsidy enquiries are handled by our sister company, AutoSys Indore (autosyssolar.com). This page is for industrial, commercial and dealer enquiries.',
  },
  {
    q: 'I am a dealer. Can I get panel / inverter rates?',
    a: 'Yes — choose the trading / dealer option in the form, or WhatsApp your product and quantity requirement to 8818880540. Rate and stock are confirmed on enquiry.',
  },
  {
    q: 'Do you handle net metering?',
    a: 'Yes, DISCOM net-metering application and liaison support in Madhya Pradesh is part of our EPC scope, through to meter installation and commissioning.',
  },
  {
    q: 'What happens after I submit the form?',
    a: 'Your enquiry reaches our team and we reply on call or WhatsApp to confirm your facility details and next step. For anything urgent, call 8818880540 directly.',
  },
];

export default function ContactPage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { isDay } = useTheme();
  const t = pageTheme(isDay);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const contactCards = [
    {
      icon: Phone,
      label: 'Call us',
      value: '+91 8818880540',
      desc: 'Industrial, commercial & dealer enquiries',
      href: PHONE_TEL,
      external: false,
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      value: '8818880540',
      desc: 'Send bill photo + roof area for faster sizing',
      href: WHATSAPP_URL,
      external: true,
    },
    {
      icon: Mail,
      label: 'Email us',
      value: EMAIL,
      desc: 'Detailed enquiry, drawings or vendor registration',
      href: `mailto:${EMAIL}`,
      external: false,
    },
    {
      icon: MapPin,
      label: 'Visit us',
      value: ADDRESS,
      desc: 'Tap for map & directions',
      href: MAPS_URL,
      external: true,
    },
  ];

  return (
    <div className={`min-h-screen ${t.bg}`}>
      <Header isScrolled={isScrolled} nonSticky={true} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: FAQS.map((faq) => ({
              '@type': 'Question',
              name: faq.q,
              acceptedAnswer: { '@type': 'Answer', text: faq.a },
            })),
          }),
        }}
      />
      {/* Enquiry process as HowTo from the same NEXT_STEPS/SHARE_ITEMS the
          page renders (no drift, no price/timeline claim — proposal is
          sized from bill, load and roof after survey). */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'HowTo',
            name: 'How to get an industrial or commercial solar proposal from Autosys Sunergy, Indore',
            description:
              'Share facility type, monthly electricity bill, roof area and city; Autosys Sunergy sizes the plant and confirms scope after a site survey. Call/WhatsApp 8818880540. Home rooftop solar is handled by sister company AutoSys Indore at autosyssolar.com.',
            supply: SHARE_ITEMS.map((item) => ({
              '@type': 'HowToSupply',
              name: item.title,
            })),
            step: NEXT_STEPS.map((s, i) => ({
              '@type': 'HowToStep',
              position: i + 1,
              name: s.title,
              text: s.desc,
              url: 'https://www.autosyssunergy.com/contact',
            })),
          }),
        }}
      />

      <HeroBand
        eyebrow="Contact Autosys Sunergy"
        title={
          <>
            Industrial / dealer <span className="text-amber-300">enquiry.</span>
          </>
        }
        sub="Share your facility type, monthly electricity bill and roof area for a plant proposal — or your panel / inverter requirement for dealer supply."
        image={PAGE_MEDIA.warehouse}
        imageAlt="Solar panels across a large industrial warehouse roof"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={PHONE_TEL}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            <Phone className="h-4 w-4" /> Call 8818880540
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
          >
            <MessageCircle className="h-4 w-4" /> WhatsApp 8818880540
          </a>
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            <Navigation className="h-4 w-4" /> Directions
          </a>
        </div>
      </HeroBand>

      {/* What to share */}
      <section className={`${CONTAINER} pt-10 sm:pt-14`}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SHARE_ITEMS.map((item, i) => (
            <div key={item.title} className={`${CARD} ${t.card} p-5`}>
              <div className="flex items-center justify-between">
                <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${t.iconChip}`}>
                  <item.icon className="h-5 w-5" />
                </span>
                <span className="text-sm font-black tracking-widest text-blue-600">0{i + 1}</span>
              </div>
              <h2 className={`mt-3 text-base font-bold leading-snug ${t.heading}`}>{item.title}</h2>
              <p className={`mt-1.5 text-sm leading-relaxed ${t.body}`}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Form + contact sidebar */}
      <section className={`${CONTAINER} ${SECTION}`}>
        <div className="grid items-start gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <ContactForm
              formType="contact"
              title="Send an Enquiry"
              subtitle="Industrial, commercial or dealer enquiry — we reply on call/WhatsApp."
              showUserTypeSelection={true}
              isCompact={false}
              isDay={isDay}
              onSuccess={(data) => {
                console.log('Contact form submitted:', data);
              }}
              onError={(error) => {
                console.error('Contact form error:', error);
              }}
            />
            <div className={`mt-5 ${CARD} ${t.card} p-5 sm:p-6`}>
              <h2 className={`flex items-center gap-2 text-lg font-bold ${t.heading}`}>
                <ClipboardList className="h-5 w-5 text-blue-600" /> What happens next
              </h2>
              <ol className="mt-4 grid gap-4 sm:grid-cols-3">
                {NEXT_STEPS.map((item) => (
                  <li key={item.step}>
                    <p className="text-sm font-black tracking-widest text-blue-600">{item.step}</p>
                    <h3 className={`mt-1 text-[15px] font-bold leading-snug ${t.heading}`}>{item.title}</h3>
                    <p className={`mt-1 text-sm leading-relaxed ${t.body}`}>{item.desc}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <aside className="space-y-5 lg:col-span-2">
            <div className={`${CARD} ${t.card} p-5 sm:p-6`}>
              <h2 className={`text-lg font-bold ${t.heading}`}>Get in touch</h2>
              <div className="mt-4 space-y-3">
                {contactCards.map((card) => (
                  <a
                    key={card.label}
                    href={card.href}
                    {...(card.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className={`group flex min-h-[64px] items-start gap-3 rounded-xl border p-3.5 transition hover:shadow-md ${
                      isDay ? 'border-slate-200 hover:border-blue-300 hover:bg-blue-50/50' : 'border-white/10 hover:border-blue-400/50 hover:bg-white/5'
                    }`}
                  >
                    <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${t.iconChip}`}>
                      <card.icon className="h-5 w-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[13px] font-bold uppercase tracking-wide text-blue-600">{card.label}</span>
                      <span className={`mt-0.5 block break-words text-[15px] font-bold leading-snug ${t.heading}`}>{card.value}</span>
                      <span className={`mt-0.5 block text-[13px] leading-snug ${t.body}`}>{card.desc}</span>
                    </span>
                    <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-blue-600" />
                  </a>
                ))}
              </div>
            </div>

            <div className={`${CARD} ${t.card} p-5 sm:p-6`}>
              <h2 className={`flex items-center gap-2 text-lg font-bold ${t.heading}`}>
                <Clock className="h-5 w-5 text-blue-600" /> Business hours
              </h2>
              <dl className="mt-4 space-y-2.5 text-[15px]">
                <div className="flex items-center justify-between gap-4">
                  <dt className={t.body}>Monday – Saturday</dt>
                  <dd className={`font-bold ${t.heading}`}>9:00 AM – 6:00 PM</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className={t.body}>Sunday</dt>
                  <dd className={`font-bold ${t.heading}`}>10:00 AM – 4:00 PM</dd>
                </div>
              </dl>
              <p className={`mt-4 flex gap-2 text-sm leading-relaxed ${t.body}`}>
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                Outside hours, WhatsApp your bill and roof area — we reply in business hours.
              </p>
            </div>

            <div className="rounded-2xl bg-slate-900 p-5 shadow-sm sm:p-6">
              <h2 className="text-lg font-bold text-white">Why Autosys Sunergy</h2>
              <ul className="mt-4 space-y-3">
                {[
                  { icon: Factory, text: 'Industrial & commercial EPC' },
                  { icon: ShieldCheck, text: 'Net-metering liaison (MP)' },
                  { icon: Zap, text: 'Panel & inverter supply' },
                  { icon: Building2, text: 'O&M / AMC support after commissioning' },
                ].map((item) => (
                  <li key={item.text} className="flex items-center gap-3 text-[15px] font-medium text-slate-200">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-amber-300">
                      <item.icon className="h-4 w-4" />
                    </span>
                    {item.text}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* Sister company + FAQ */}
      <section className={`border-t ${t.band}`}>
        <div className={`${CONTAINER} ${SECTION}`}>
          <SectionHead
            eyebrow="Before you enquire"
            title="Right enquiry, right team."
            theme={t}
          />
          <SisterCompanyBlock theme={t} />
          <div className="mt-10 grid gap-8 lg:grid-cols-5 lg:gap-12">
            <div className="lg:col-span-2">
              <SectionHead
                eyebrow="Common questions"
                title="Answered plainly."
                sub="Anything else — call or WhatsApp 8818880540 and ask directly."
                theme={t}
              />
              <ul className="-mt-2 space-y-2.5">
                {[
                  'Sized from your bill, load and roof — not a standard package.',
                  'Payback calculated from your tariff in the proposal, not advertised.',
                  'Net metering and AMC scope defined in writing before you sign.',
                ].map((point) => (
                  <li key={point} className={`flex gap-2 text-[15px] leading-relaxed ${t.body}`}>
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-blue-600" /> {point}
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-3">
              <div className={`divide-y ${t.divider} ${CARD} ${t.card} px-5 sm:px-6`}>
                {FAQS.map((faq, i) => (
                  <div key={faq.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      aria-expanded={openFaq === i}
                      className={`flex min-h-[52px] w-full items-center justify-between gap-4 py-4 text-left text-[15px] font-bold sm:text-base ${t.heading}`}
                    >
                      {faq.q}
                      <ChevronDown className={`h-5 w-5 shrink-0 text-blue-600 transition ${openFaq === i ? 'rotate-180' : ''}`} />
                    </button>
                    <p className={`${BODY} pb-5 ${t.body}`} hidden={openFaq !== i}>{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Share four things. We take it from there."
        sub="Facility type, monthly electricity bill, roof area and city — enough for us to judge fit and size a plant."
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
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
        >
          <MessageCircle className="h-4 w-4" /> WhatsApp 8818880540
        </a>
        <a
          href={PHONE_TEL}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
        >
          <Phone className="h-4 w-4" /> Call 8818880540
        </a>
      </CtaBand>

      <Footer />
    </div>
  );
}
