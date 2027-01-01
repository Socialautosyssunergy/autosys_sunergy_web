'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft, ArrowRight, Building2, CheckCircle2, ExternalLink, Factory, MapPin, Sun, Zap,
} from 'lucide-react';
import Header from '@/components/home/Header';
import Footer from '@/components/home/Footer';
import { useTheme } from '@/contexts/ThemeContext';
import { formatCapacity, type Project } from '@/data/projects';
import {
  BODY, CARD, CONTAINER, CallButton, CtaBand, OutlineLink, PAGE_MEDIA, SECTION,
  SectionHead, WhatsAppButton, pageTheme,
} from '@/components/pages/design';

/**
 * Project detail — batch 2 redesign (2027-01-01), shared design system.
 * Only verified list data (client, capacity, sector, location, system)
 * plus the client's own website where verified. A real facility photo
 * is shown only for that facility and labelled with its source; other
 * projects get a clearly captioned generic illustration in the hero —
 * never presented as the client's site, and no demo/sample media.
 */

const shortCapacity = (kw: number) =>
  kw >= 1000 ? `${(kw / 1000).toFixed(2).replace(/\.?0+$/, '')} MW` : `${kw} kW`;

const genericImage = (sector: string) =>
  /education|hospitality|healthcare|temple|community|sports/i.test(sector)
    ? PAGE_MEDIA.institutional
    : /cold storage|agro|trading|distribution/i.test(sector)
      ? PAGE_MEDIA.warehouse
      : PAGE_MEDIA.factory;

const DELIVERY = [
  'Bill & load study — plant sized to daytime consumption',
  'Site survey, shadow check and roof layout',
  'Panels, inverters and structure supplied & installed',
  'Net metering and commissioning handled in MP',
  'Monitoring with AMC / O&M scope in writing',
];

export default function ProjectDetailClient({ project, related, sectorCount, sectorCapacity }: {
  project: Project; related: Project[]; sectorCount: number; sectorCapacity: number;
}) {
  const { isDay } = useTheme();
  const t = pageTheme(isDay);
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => { const f = () => setIsScrolled(window.scrollY > 50); window.addEventListener('scroll', f); return () => window.removeEventListener('scroll', f); }, []);

  const heroImage = project.facilityImage ?? genericImage(project.sector);
  const facts = [
    { icon: Zap, label: 'Capacity', value: formatCapacity(project.capacityKw) },
    { icon: Factory, label: 'Sector', value: project.sector },
    { icon: MapPin, label: 'Location', value: project.location },
    { icon: Sun, label: 'System', value: project.system },
  ];
  const highlights = [
    `${formatCapacity(project.capacityKw)} ${project.system.toLowerCase()}`,
    `Built for a ${project.sector.toLowerCase()} facility in ${project.city}`,
    'Industrial & commercial EPC by Autosys Sunergy, Indore',
    sectorCount > 1
      ? `One of ${sectorCount} ${project.sector} projects on our client list (${shortCapacity(sectorCapacity)} combined)`
      : 'Listed on our named client project list',
  ];
  const waHref = 'https://wa.me/918818880540?text=' + encodeURIComponent(
    `Hello Autosys Sunergy, I saw the ${project.client} ${shortCapacity(project.capacityKw)} project and want a similar plant.\nFacility type: \nMonthly electricity bill: \nRoof area: \nCity: `);

  return (
    <div className={`min-h-screen ${t.bg}`}>
      <Header isScrolled={isScrolled} nonSticky={true} />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-slate-900">
          <img src={heroImage} alt={project.facilityImage ? `${project.client} facility` : 'Solar panels on an industrial building (generic illustration)'}
            className="absolute inset-0 h-full w-full object-cover" loading="eager" decoding="async" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/88 via-slate-950/62 to-slate-900/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
          <div className={`${CONTAINER} relative py-10 sm:py-14 lg:py-16`}>
            <Link href="/projects" className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/25 backdrop-blur-sm transition hover:bg-white/20">
              <ArrowLeft className="h-4 w-4" /> All solar projects
            </Link>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[13px] font-bold uppercase tracking-[0.16em] text-amber-300 ring-1 ring-white/20 backdrop-blur-sm">
              {project.sector} · {project.city}
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-5xl">
              {project.client} — {shortCapacity(project.capacityKw)} Solar Project, {project.city}
            </h1>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-slate-200 sm:text-lg">
              {formatCapacity(project.capacityKw)} {project.system.toLowerCase()} for a {project.sector.toLowerCase()} facility at {project.location}, by Autosys Sunergy — industrial &amp; commercial solar EPC, Madhya Pradesh.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <WhatsAppButton href={waHref} label="Plan a similar plant" />
              <CallButton outline />
            </div>
            <p className="mt-5 text-[13px] leading-relaxed text-slate-300">
              {project.facilityImage
                ? (project.mediaSourceUrl
                    ? <a href={project.mediaSourceUrl} target="_blank" rel="noopener noreferrer" className="underline decoration-dotted underline-offset-4">{project.mediaSource ?? 'Client facility photo'}</a>
                    : (project.mediaSource ?? 'Client facility photo'))
                : 'Hero image is a generic solar illustration — not this facility. Verified project details are in the cards below.'}
            </p>
          </div>
        </section>

        {/* Key facts */}
        <section className={`${CONTAINER} pt-8 sm:pt-10`}>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {facts.map(f => (
              <div key={f.label} className={`${CARD} ${t.card} p-5`}>
                <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${t.iconChip}`}><f.icon className="h-5 w-5" /></span>
                <p className={`mt-3 text-[13px] font-bold uppercase tracking-[0.14em] ${t.body}`}>{f.label}</p>
                <p className={`mt-1 text-base font-black leading-snug tracking-tight sm:text-lg ${t.heading}`}>{f.value}</p>
              </div>
            ))}
          </div>
        </section>

        {/* About + highlights */}
        <section className={`${CONTAINER} ${SECTION}`}>
          <div className="grid gap-5 lg:grid-cols-2">
            <div className={`${CARD} ${t.card} overflow-hidden`}>
              <div className="relative">
                <img src={PAGE_MEDIA.mounting} alt="Mounting structure being installed for an industrial solar plant" loading="lazy" decoding="async" className="aspect-[16/8] w-full object-cover" />
                <span className="absolute bottom-3 left-3 rounded-full bg-black/70 px-3 py-1 text-[13px] font-semibold text-white">Generic installation illustration</span>
              </div>
              <div className="p-6">
                <h2 className={`text-2xl font-black tracking-tight ${t.heading}`}>About this plant</h2>
                <p className={`${BODY} mt-3 ${t.body}`}>
                  {project.client} runs a {formatCapacity(project.capacityKw)} {project.system.toLowerCase()} at {project.location}. It is one of the named installations on the Autosys Sunergy client list for {project.sector.toLowerCase()} facilities in Madhya Pradesh.
                </p>
                <p className={`${BODY} mt-3 ${t.body}`}>
                  Plants like this are sized around daytime load and roof area, so generation is used where it is produced. Your quote follows the same route: bill study and survey first, payback maths shown before you commit.
                </p>
                {project.proofUrl && (
                  <a href={project.proofUrl} target="_blank" rel="noopener noreferrer"
                    className="mt-5 inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-blue-600 px-5 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-600 hover:text-white">
                    <Building2 className="h-4 w-4" /> Client official website — {project.proofUrl.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')} <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>

            <div className="grid gap-5">
              <div className={`${CARD} ${t.card} p-6`}>
                <h2 className={`text-2xl font-black tracking-tight ${t.heading}`}>Project highlights</h2>
                <ul className="mt-4 grid gap-3">
                  {highlights.map(h => (
                    <li key={h} className={`flex items-start gap-3 text-[15px] leading-relaxed ${t.body}`}>
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />{h}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl bg-slate-900 p-6 shadow-sm">
                <h2 className="text-xl font-black tracking-tight text-white">How a similar plant is delivered</h2>
                <ul className="mt-4 grid gap-2.5">
                  {DELIVERY.map(d => (
                    <li key={d} className="flex items-start gap-3 text-sm leading-relaxed text-slate-200">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />{d}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                  <WhatsAppButton href={waHref} label="WhatsApp 8818880540" />
                  <OutlineLink href="/services">Solar EPC services</OutlineLink>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related */}
        {related.length > 0 && (
          <section className={`border-t ${t.band}`}>
            <div className={`${CONTAINER} ${SECTION}`}>
              <SectionHead eyebrow="More from the client list" title={`More ${project.sector} / ${project.city} projects`} theme={t} />
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {related.map(p => (
                  <li key={p.slug} className={`group flex flex-col overflow-hidden ${CARD} ${t.card} transition hover:-translate-y-0.5 hover:shadow-md`}>
                    <Link href={`/projects/${p.slug}`} aria-label={`${p.client} project`} className="relative block aspect-[16/9] overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-blue-800">
                      {p.facilityImage
                        ? <img src={p.facilityImage} alt={`${p.client} facility`} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]" />
                        : <span className="flex h-full flex-col justify-end p-4"><span className="text-2xl font-black tracking-tight text-white">{shortCapacity(p.capacityKw)}</span><span className="text-[13px] font-semibold uppercase tracking-[0.14em] text-blue-200">{p.system}</span></span>}
                      {p.facilityImage && <span className="absolute bottom-3 right-3 rounded-full bg-blue-700 px-3 py-1 text-sm font-black text-white">{shortCapacity(p.capacityKw)}</span>}
                    </Link>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className={`text-base font-black leading-snug tracking-tight ${t.heading}`}>
                        <Link href={`/projects/${p.slug}`} className="hover:text-blue-700">{p.client}</Link>
                      </h3>
                      <p className={`mt-1.5 flex items-start gap-1.5 text-sm leading-relaxed ${t.body}`}><MapPin className="mt-0.5 h-4 w-4 shrink-0" />{p.location}</p>
                      <p className={`mt-1 text-sm ${t.body}`}>{p.sector}</p>
                      <Link href={`/projects/${p.slug}`} className="mt-auto inline-flex min-h-[44px] items-center gap-1.5 pt-2 text-sm font-bold text-blue-700 hover:text-blue-800">View project <ArrowRight className="h-4 w-4" /></Link>
                    </div>
                  </li>
                ))}
              </ul>
              <Link href="/projects" className="mt-6 inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-blue-600 px-6 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-600 hover:text-white">
                See all named projects <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </section>
        )}

        <div className="pt-10 sm:pt-14">
          <CtaBand title={`Want a ${shortCapacity(project.capacityKw)}-class plant for your facility?`}
            sub="Share your facility type, monthly bill, roof area and city — quote after survey, with payback maths shown. No invented savings."
            footnote="Autosys Sunergy · A-1/C, Pologround Industrial Area, Indore 452015">
            <WhatsAppButton href={waHref} label="WhatsApp your bill & roof" />
            <CallButton outline />
            <OutlineLink href="/contact">Send enquiry</OutlineLink>
          </CtaBand>
        </div>
      </main>
      <Footer />
    </div>
  );
}
