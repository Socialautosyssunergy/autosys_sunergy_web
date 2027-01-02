'use client';

import React, { useState, useEffect } from 'react';
import {
  Award,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  GraduationCap,
  Heart,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  TrendingUp,
  Users,
  Wrench,
  Zap,
} from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import Header from '@/components/home/Header';
import Footer from '@/components/home/Footer';
import {
  ADDRESS,
  BODY,
  CARD,
  CONTAINER,
  CtaBand,
  HeroBand,
  PAGE_MEDIA,
  SECTION,
  SectionHead,
  pageTheme,
} from '@/components/pages/design';

const EMAIL = 'social@autosyssunergy.com';
const RESUME_MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent('Resume - Autosys Sunergy')}&body=${encodeURIComponent('Hello Autosys Sunergy, my resume is attached.\nRole area I am interested in: \nName: \nCity: \nExperience: ')}`;
const WHATSAPP_CAREERS =
  'https://wa.me/918818880540?text=Hello%20Autosys%20Sunergy%2C%20I%20want%20to%20ask%20about%20a%20job%20role.';

// No invented openings, salaries or headcounts: these are the work areas
// the company hires for. Openings change with project load and are
// confirmed when a candidate applies (existing softened wording kept).
const QUICK_FACTS = [
  { value: 'Indore, MP', label: 'Base — Pologround Industrial Area' },
  { value: 'EPC + Supply', label: 'Industrial solar & distribution' },
  { value: 'Field + Office', label: 'Site, sales, project & service work' },
  { value: 'Email / WhatsApp', label: 'How to apply — no portal needed' },
];

const BENEFITS = [
  {
    icon: Heart,
    title: 'Health & Wellness',
    desc: 'Benefits as per company policy — confirmed at offer stage.',
  },
  {
    icon: GraduationCap,
    title: 'Learning & Development',
    desc: 'Continuous training and skill development opportunities.',
  },
  {
    icon: TrendingUp,
    title: 'Career Growth',
    desc: 'Clear career progression paths and performance-based promotions.',
  },
  {
    icon: Award,
    title: 'Recognition',
    desc: 'Performance recognition as per company policy.',
  },
];

const WORK_AREAS = [
  {
    icon: Zap,
    area: 'Engineering',
    title: 'Solar Installation Engineering',
    desc: 'Design and oversee solar panel installations for commercial and industrial projects.',
    work: ['Site survey and technical assessment', 'System design and layout planning', 'Installation supervision and quality control'],
    background: 'B.Tech / Diploma in Electrical or Electronics; solar PV and electrical safety knowledge helps.',
  },
  {
    icon: Briefcase,
    area: 'Sales',
    title: 'Sales — Solar Solutions',
    desc: 'Promote solar energy solutions to commercial and industrial clients across Madhya Pradesh.',
    work: ['Generate leads and convert prospects', 'Product demonstrations and presentations', 'Client relationship management'],
    background: 'Graduate in any field with strong communication; solar product knowledge is a plus.',
  },
  {
    icon: ClipboardCheck,
    area: 'Operations',
    title: 'Project Management — Solar',
    desc: 'Lead end-to-end project execution for large-scale solar installations.',
    work: ['Project planning and resource allocation', 'Team coordination and vendor management', 'Quality, timelines and client reporting'],
    background: 'B.Tech / MBA with project management experience; renewable energy exposure preferred.',
  },
  {
    icon: Wrench,
    area: 'Service',
    title: 'Maintenance & Service',
    desc: 'Routine maintenance, monitoring and troubleshooting of solar energy systems.',
    work: ['Preventive maintenance of solar systems', 'System performance monitoring', 'Troubleshooting, repairs and customer support'],
    background: 'ITI / Diploma in Electrical; willing to travel for field work, safety-conscious.',
  },
];

const WORKING_HERE = [
  {
    image: PAGE_MEDIA.mounting,
    imageAlt: 'Mounting structure installation work at an industrial solar site',
    title: 'Field & Site Work',
    desc: 'Field-first work: site surveys, installation supervision, structure and inverter work at industrial sites across Madhya Pradesh.',
  },
  {
    image: PAGE_MEDIA.engineers,
    imageAlt: 'Engineers inspecting rooftop solar panels together',
    title: 'Continuous Learning',
    desc: 'Training and certification support as per role and company policy — plant design, safety and service skills on live projects.',
  },
  {
    image: PAGE_MEDIA.monitoring,
    imageAlt: 'Solar plant generation monitoring screens',
    title: 'Clear Terms',
    desc: 'Work pattern, travel and leave as per role and company policy — confirmed at offer stage, before you join.',
  },
];

const PROCESS = [
  {
    step: '01',
    icon: Send,
    title: 'Apply by Email',
    desc: `Email your resume to ${EMAIL} with the role area in the subject.`,
  },
  {
    step: '02',
    icon: Users,
    title: 'Initial Screening',
    desc: 'Our team reviews your profile and confirms if the role is currently open.',
  },
  {
    step: '03',
    icon: CheckCircle2,
    title: 'Technical Interview',
    desc: 'Technical assessment with our engineering team.',
  },
  {
    step: '04',
    icon: Award,
    title: 'Final Interview',
    desc: 'Meet with the leadership team and discuss your offer.',
  },
];

const FAQS = [
  {
    q: 'Is the role I want currently open?',
    a: 'Openings change with project load. These pages list the role areas we hire for in Indore — apply by email and we will confirm if the role is currently open.',
  },
  {
    q: 'How do I apply?',
    a: `Email your resume to ${EMAIL} with the role area in the subject line, or message us on WhatsApp at 8818880540. There is no separate application portal.`,
  },
  {
    q: 'Where is the work based?',
    a: `Our office is at ${ADDRESS}. Most roles involve site visits to factories, warehouses and institutions in and around Indore and across Madhya Pradesh.`,
  },
  {
    q: 'What about salary and benefits?',
    a: 'Salary is discussed for the specific role, and benefits, work pattern, travel and leave are as per company policy — all confirmed at offer stage.',
  },
];

export default function CareersPage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { isDay } = useTheme();
  const t = pageTheme(isDay);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
      {/* Role areas as an ItemList from the same WORK_AREAS the page
          renders, so schema never drifts. Deliberately not JobPosting:
          openings change with project load and are confirmed on apply,
          so no opening, salary or headcount is claimed. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: 'Role areas at Autosys Sunergy, Indore',
            description:
              'Work areas Autosys Sunergy Pvt. Ltd. (industrial and commercial solar EPC, Indore) hires for. Openings change with project load and are confirmed when a candidate applies. Home rooftop solar is handled by sister company AutoSys Indore (autosyssolar.com). Call/WhatsApp 8818880540.',
            url: 'https://www.autosyssunergy.com/careers',
            numberOfItems: WORK_AREAS.length,
            itemListElement: WORK_AREAS.map((role, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: `${role.area} — ${role.title}`,
              description: `${role.desc} Work includes: ${role.work.join('; ')}. Background: ${role.background}`,
            })),
          }),
        }}
      />

      <HeroBand
        eyebrow="Careers at Autosys Sunergy"
        title={
          <>
            Build your future in <span className="text-amber-300">solar energy.</span>
          </>
        }
        sub="Join an Indore-based industrial solar EPC and distribution company — engineering, sales, project and service work on real plants across Madhya Pradesh."
        image={PAGE_MEDIA.engineers}
        imageAlt="Engineers inspecting rooftop solar panels at an industrial facility"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={RESUME_MAILTO}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            <Mail className="h-4 w-4" /> Email Your Resume
          </a>
          <a
            href={WHATSAPP_CAREERS}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
          >
            <MessageCircle className="h-4 w-4" /> WhatsApp 8818880540
          </a>
          <a
            href="#work-areas"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            <Briefcase className="h-4 w-4" /> Roles We Hire For
          </a>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {QUICK_FACTS.map((fact) => (
            <div key={fact.label} className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/20 backdrop-blur-sm sm:p-5">
              <p className="text-lg font-black tracking-tight text-white sm:text-xl">{fact.value}</p>
              <p className="mt-1 text-[13px] leading-snug text-slate-200">{fact.label}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 flex items-start gap-2 text-[13px] leading-relaxed text-slate-300">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
          Openings change with project load — apply and we will confirm if the role is currently open.
        </p>
      </HeroBand>

      {/* Why join */}
      <section className={`${CONTAINER} ${SECTION}`}>
        <SectionHead
          eyebrow="Why join us"
          title="Work that builds plants — and skills."
          sub="We invest in our people because they are our greatest asset. Terms are stated plainly and confirmed at offer stage."
          theme={t}
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((benefit) => (
            <article key={benefit.title} className={`${CARD} ${t.card} p-5 transition hover:shadow-lg sm:p-6`}>
              <span className={`flex h-12 w-12 items-center justify-center rounded-xl ${t.iconChip}`}>
                <benefit.icon className="h-6 w-6" />
              </span>
              <h3 className={`mt-4 text-lg font-bold leading-snug ${t.heading}`}>{benefit.title}</h3>
              <p className={`mt-2 text-sm leading-relaxed ${t.body}`}>{benefit.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Working here — image cards */}
      <section className={`border-y ${t.band}`}>
        <div className={`${CONTAINER} ${SECTION}`}>
          <SectionHead
            eyebrow="Working with us"
            title="Field-first, Indore-based."
            sub="Engineering, sales, service and operations roles based in Indore, with site work at factories, warehouses and institutions across Madhya Pradesh."
            theme={t}
          />
          <div className="grid gap-5 md:grid-cols-3">
            {WORKING_HERE.map((item) => (
              <article key={item.title} className={`group overflow-hidden ${CARD} ${t.card} transition hover:shadow-lg`}>
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="p-5 sm:p-6">
                  <h3 className={`text-lg font-bold leading-snug ${t.heading}`}>{item.title}</h3>
                  <p className={`mt-2 text-sm leading-relaxed ${t.body}`}>{item.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Work areas */}
      <section id="work-areas" className={`${CONTAINER} ${SECTION} scroll-mt-24`}>
        <SectionHead
          eyebrow="Career opportunities"
          title="Roles we hire for."
          sub="These are the role areas we hire for in Indore. Openings change with project load — apply by email and we will confirm if the role is currently open."
          theme={t}
        />
        <div className="grid gap-5 lg:grid-cols-2">
          {WORK_AREAS.map((role) => (
            <article key={role.title} className={`flex flex-col ${CARD} ${t.card} p-5 transition hover:shadow-lg sm:p-6`}>
              <div className="flex items-start gap-4">
                <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${t.iconChip}`}>
                  <role.icon className="h-6 w-6" />
                </span>
                <div className="min-w-0">
                  <p className={`inline-flex rounded-full px-2.5 py-1 text-[13px] font-bold ${t.chip}`}>{role.area}</p>
                  <h3 className={`mt-2 text-xl font-bold leading-snug ${t.heading}`}>{role.title}</h3>
                  <p className={`mt-1 flex items-center gap-1.5 text-sm ${t.body}`}>
                    <MapPin className="h-4 w-4 shrink-0 text-blue-600" /> Indore, MP · site travel as per role
                  </p>
                </div>
              </div>
              <p className={`mt-4 text-[15px] leading-relaxed ${t.body}`}>{role.desc}</p>
              <ul className="mt-4 space-y-2">
                {role.work.map((point) => (
                  <li key={point} className={`flex gap-2 text-sm leading-snug ${t.body}`}>
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" /> {point}
                  </li>
                ))}
              </ul>
              <p className={`mt-4 rounded-xl p-3.5 text-sm leading-relaxed ${isDay ? 'bg-slate-50 text-slate-600' : 'bg-white/5 text-slate-300'}`}>
                <span className={`font-bold ${t.heading}`}>Backgrounds that fit: </span>
                {role.background}
              </p>
              <div className="mt-auto flex flex-col gap-3 pt-5 sm:flex-row">
                <a
                  href={`mailto:${EMAIL}?subject=${encodeURIComponent(`Application: ${role.title}`)}&body=${encodeURIComponent(`Hello Autosys Sunergy, I want to apply for ${role.title}. My name, city, experience and resume are attached / shared below.`)}`}
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  <Mail className="h-4 w-4" /> Apply by Email
                </a>
                <a
                  href={WHATSAPP_CAREERS}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl border border-green-600 px-5 py-3 text-sm font-semibold text-green-700 transition hover:bg-green-600 hover:text-white"
                >
                  <MessageCircle className="h-4 w-4" /> Ask on WhatsApp
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Hiring process */}
      <section className={`border-y ${t.band}`}>
        <div className={`${CONTAINER} ${SECTION}`}>
          <SectionHead
            eyebrow="Application process"
            title="Simple, and confirmed at each step."
            sub="A transparent hiring process — starting with confirming whether the role is currently open."
            theme={t}
          />
          <ol className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            <span aria-hidden="true" className="absolute left-0 right-0 top-6 hidden h-0.5 bg-gradient-to-r from-blue-200 via-blue-400 to-amber-400 lg:block" />
            {PROCESS.map((item) => (
              <li key={item.step} className={`relative ${CARD} ${t.card} p-5`}>
                <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-slate-900 text-amber-300 ring-4 ring-white">
                  <item.icon className="h-5 w-5" />
                </span>
                <p className="mt-4 text-[13px] font-black tracking-widest text-blue-600">STEP {item.step}</p>
                <h3 className={`mt-1 text-base font-bold leading-snug ${t.heading}`}>{item.title}</h3>
                <p className={`mt-2 text-sm leading-relaxed ${t.body}`}>{item.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className={`${CONTAINER} ${SECTION}`}>
        <div className="grid gap-8 lg:grid-cols-5 lg:gap-12">
          <div className="lg:col-span-2">
            <SectionHead
              eyebrow="Before you apply"
              title="Questions, answered plainly."
              sub="Anything else — ask us directly on WhatsApp at 8818880540 or by email."
              theme={t}
            />
            <div className={`-mt-2 ${CARD} ${t.card} p-5 sm:p-6`}>
              <h3 className={`text-base font-bold ${t.heading}`}>Office</h3>
              <p className={`mt-1 flex items-start gap-2 text-[15px] leading-relaxed ${t.body}`}>
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-blue-600" /> {ADDRESS}
              </p>
              <p className={`mt-3 flex items-start gap-2 text-[15px] leading-relaxed ${t.body}`}>
                <Mail className="mt-1 h-4 w-4 shrink-0 text-blue-600" /> {EMAIL}
              </p>
            </div>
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
      </section>

      <CtaBand
        title="Ready to power your career?"
        sub="Send your resume with the role area in the subject — we will confirm if the role is currently open and take it from there."
      >
        <a
          href={RESUME_MAILTO}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          <Mail className="h-4 w-4" /> Email Your Resume
        </a>
        <a
          href={WHATSAPP_CAREERS}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
        >
          <MessageCircle className="h-4 w-4" /> WhatsApp 8818880540
        </a>
      </CtaBand>

      <Footer />
    </div>
  );
}
