'use client';
import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight, Building2, CheckCircle2, ExternalLink, Factory, GraduationCap,
  Hotel, Landmark, MapPin, Package, Snowflake, Sun, Zap,
} from 'lucide-react';
import Header from '@/components/home/Header';
import Footer from '@/components/home/Footer';
import { useTheme } from '@/contexts/ThemeContext';
import { formatCapacity, type Project } from '@/data/projects';
import {
  BODY, CARD, CONTAINER, CallButton, CtaBand, HeroBand, OutlineLink, PAGE_MEDIA,
  SECTION, SectionHead, WhatsAppButton, pageTheme,
} from '@/components/pages/design';

/**
 * Projects listing — batch 2 redesign (2027-01-01), shared design system.
 * Verified data only: counts/capacity computed from the project list.
 * Real facility photos (Trident / Medicaps / Schon, labelled with source)
 * stay on their own cards; projects without a verified photo get a
 * designed capacity tile — never a repeated sample/demo image and never
 * a generic AI scene presented as that client's plant.
 */

const shortCapacity = (kw: number) =>
  kw >= 1000 ? `${(kw / 1000).toFixed(2).replace(/\.?0+$/, '')} MW` : `${kw} kW`;

interface SectorGroup { id: string; label: string; icon: React.ElementType; match: (sector: string) => boolean; blurb: string }
const SECTOR_GROUPS: SectorGroup[] = [
  { id: 'manufacturing', label: 'Manufacturing & Industry', icon: Factory, blurb: 'Textile, food, packaging, furniture, pharma and engineering plants running daytime load on solar.', match: s => /manufactur|textile|food|packaging|pharma|electronics|iron|cement/i.test(s) },
  { id: 'education', label: 'Education & Institutions', icon: GraduationCap, blurb: 'Universities, colleges and schools where generation hours match campus hours.', match: s => /education/i.test(s) },
  { id: 'cold-agro', label: 'Cold Storage & Agro', icon: Snowflake, blurb: 'Cold storages and agro units with steady refrigeration and processing load.', match: s => /cold storage|agro/i.test(s) },
  { id: 'hospitality-health', label: 'Hospitality & Healthcare', icon: Hotel, blurb: 'Hotels, resorts, hospitals and nursing homes cutting daytime grid draw.', match: s => /hospitality|healthcare/i.test(s) },
  { id: 'trade-community', label: 'Trade, Community & Others', icon: Landmark, blurb: 'Trading houses, temples, sports arenas and community facilities across MP.', match: () => true },
];
const groupOf = (p: Project) => SECTOR_GROUPS.find(g => g.match(p.sector)) ?? SECTOR_GROUPS[SECTOR_GROUPS.length - 1];

const PROCESS = [
  { title: 'Bill & Load Study', desc: 'Your monthly bill, sanctioned load and roof are studied first — plant size follows your load, not a sales target.' },
  { title: 'Survey & Design', desc: 'Site survey, shadow check and layout, with generation and payback maths shown before you commit.' },
  { title: 'Supply & Installation', desc: 'Panels, inverters and structure supplied and installed by our Indore team, net metering handled in MP.' },
  { title: 'Commissioning & O&M', desc: 'Plant commissioned with monitoring, then AMC / O&M scope in writing so output stays protected.' },
];

function ProjectVisual({ p, tall = false }: { p: Project; tall?: boolean }) {
  const Icon = groupOf(p).icon;
  if (p.facilityImage) {
    return (
      <div className={`relative overflow-hidden bg-slate-900 ${tall ? 'aspect-[16/10]' : 'aspect-[16/9]'}`}>
        <img src={p.facilityImage} alt={`${p.client} facility`} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]" />
        <span className="absolute left-3 top-3 rounded-full bg-black/70 px-3 py-1 text-[13px] font-bold text-white">Client facility photo</span>
        <span className="absolute bottom-3 right-3 rounded-full bg-blue-700 px-3 py-1 text-sm font-black text-white">{shortCapacity(p.capacityKw)}</span>
      </div>
    );
  }
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-blue-800 ${tall ? 'aspect-[16/10]' : 'aspect-[16/9]'}`} aria-hidden>
      <Sun className="absolute -right-6 -top-6 h-32 w-32 text-amber-400/20" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/40 to-transparent" />
      <div className="relative flex h-full flex-col justify-between p-5">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-amber-300 ring-1 ring-white/20"><Icon className="h-5 w-5" /></span>
        <div>
          <p className="text-3xl font-black tracking-tight text-white">{shortCapacity(p.capacityKw)}</p>
          <p className="mt-1 text-[13px] font-semibold uppercase tracking-[0.14em] text-blue-200">{p.system}</p>
        </div>
      </div>
    </div>
  );
}

export default function ProjectsClient({ projects }: { projects: Project[] }) {
  const { isDay } = useTheme();
  const t = pageTheme(isDay);
  const [isScrolled, setIsScrolled] = useState(false);
  const [sector, setSector] = useState('All sectors');
  const [city, setCity] = useState('All cities');
  const [size, setSize] = useState('All sizes');
  const [group, setGroup] = useState('all');
  useEffect(() => { const f = () => setIsScrolled(window.scrollY > 50); window.addEventListener('scroll', f); return () => window.removeEventListener('scroll', f); }, []);

  const sectors = useMemo(() => ['All sectors', ...Array.from(new Set(projects.map(p => p.sector))).sort()], [projects]);
  const cities = useMemo(() => ['All cities', ...Array.from(new Set(projects.map(p => p.city))).sort()], [projects]);
  const total = projects.reduce((s, p) => s + p.capacityKw, 0);
  const featured = projects.filter(p => p.featured);
  const groupStats = SECTOR_GROUPS.map(g => {
    const list = projects.filter(p => groupOf(p).id === g.id);
    return { ...g, count: list.length, capacity: list.reduce((s, p) => s + p.capacityKw, 0) };
  }).filter(g => g.count > 0);
  const filtered = projects.filter(p =>
    (group === 'all' || groupOf(p).id === group) &&
    (sector === 'All sectors' || p.sector === sector) &&
    (city === 'All cities' || p.city === city) &&
    (size === 'All sizes' || (size === '100 kW+' ? p.capacityKw >= 100 : size === '50–99 kW' ? p.capacityKw >= 50 && p.capacityKw < 100 : p.capacityKw < 50)));
  const hasFilters = group !== 'all' || sector !== 'All sectors' || city !== 'All cities' || size !== 'All sizes';
  const clearFilters = () => { setGroup('all'); setSector('All sectors'); setCity('All cities'); setSize('All sizes'); };
  const selectClass = `min-h-[48px] w-full rounded-xl border px-3.5 py-3 text-sm font-medium outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 sm:w-auto ${isDay ? 'border-slate-300 bg-white text-slate-800' : 'border-slate-700 bg-slate-900 text-slate-100'}`;

  const stats = [
    { icon: Building2, value: `${projects.length}`, label: 'Named client projects', note: 'Every project below is named' },
    { icon: Zap, value: shortCapacity(total), label: 'Combined listed capacity', note: 'Computed from this list*' },
    { icon: MapPin, value: `${cities.length - 1} cities`, label: 'Across Madhya Pradesh', note: 'Indore, Ratlam, Jabalpur & more' },
    { icon: Factory, value: `${sectors.length - 1} sectors`, label: 'Factories to institutions', note: 'On-grid plants, sized to load' },
  ];

  return (
    <div className={`min-h-screen ${t.bg}`}>
      <Header isScrolled={isScrolled} nonSticky={true} />
      <main>
        <HeroBand
          eyebrow="Our reputed clients"
          title={<>Industrial &amp; Commercial Solar Projects in Madhya Pradesh</>}
          sub={`On-grid solar plants for factories, universities, cold storages, hospitals, hotels and institutions — ${projects.length} named projects totalling ${shortCapacity(total)}, listed below with capacity, sector and location.`}
          image={PAGE_MEDIA.factory}
          imageAlt="Rooftop solar panels on an industrial factory building"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <WhatsAppButton label="WhatsApp your bill & roof" />
            <CallButton outline />
            <OutlineLink href="/services">Solar EPC services</OutlineLink>
          </div>
        </HeroBand>

        {/* Verified stats */}
        <section className={`${CONTAINER} pt-8 sm:pt-10`}>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {stats.map(s => (
              <div key={s.label} className={`${CARD} ${t.card} p-5`}>
                <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${t.iconChip}`}><s.icon className="h-5 w-5" /></span>
                <p className={`mt-3 text-2xl font-black tracking-tight sm:text-3xl ${t.heading}`}>{s.value}</p>
                <p className={`mt-1 text-sm font-semibold ${t.heading}`}>{s.label}</p>
                <p className={`mt-0.5 text-[13px] leading-relaxed ${t.body}`}>{s.note}</p>
              </div>
            ))}
          </div>
          <p className={`mt-3 text-[13px] ${t.body}`}>* Capacity total is computed from the {projects.length} named projects on this page — no rounded marketing number.</p>
        </section>

        {/* Featured */}
        <section className={`${CONTAINER} ${SECTION}`}>
          <SectionHead eyebrow="Featured projects" title="Plants our clients run on" sub="Our largest listed installations. Where a verified client facility photo exists it is shown and labelled; other cards carry the plant capacity — never a stock photo passed off as the site." theme={t} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map(p => (
              <article key={p.slug} className={`group flex flex-col overflow-hidden ${CARD} ${t.card} transition hover:-translate-y-0.5 hover:shadow-md`}>
                <Link href={`/projects/${p.slug}`} aria-label={`${p.client} project`}><ProjectVisual p={p} tall /></Link>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex flex-wrap gap-1.5">
                    <span className={`rounded-full px-2.5 py-1 text-[13px] font-semibold ${t.chip}`}>{p.sector}</span>
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[13px] font-semibold ${t.chip}`}><MapPin className="h-3.5 w-3.5" />{p.city}</span>
                  </div>
                  <h3 className={`mt-3 text-lg font-black leading-snug tracking-tight ${t.heading}`}>
                    <Link href={`/projects/${p.slug}`} className="hover:text-blue-700">{p.client}</Link>
                  </h3>
                  <p className={`mt-1.5 text-sm leading-relaxed ${t.body}`}>{formatCapacity(p.capacityKw)} {p.system.toLowerCase()} for a {p.sector.toLowerCase()} facility in {p.city}.</p>
                  <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-4">
                    <Link href={`/projects/${p.slug}`} className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-blue-700 hover:text-blue-800">View project <ArrowRight className="h-4 w-4" /></Link>
                    {p.proofUrl && <a href={p.proofUrl} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-[44px] items-center gap-1 text-sm font-semibold underline decoration-dotted underline-offset-4 ${t.body}`}>Client website <ExternalLink className="h-3.5 w-3.5" /></a>}
                  </div>
                  {p.mediaSource && p.facilityImage && (
                    <p className={`text-[13px] leading-relaxed ${t.body}`}>{p.mediaSourceUrl ? <a href={p.mediaSourceUrl} target="_blank" rel="noopener noreferrer" className="underline decoration-dotted underline-offset-4">{p.mediaSource}</a> : p.mediaSource}</p>
                  )}
                </div>
              </article>
            ))}
            {/* Enquiry tile fills the grid — no empty slot */}
            <article className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-slate-900 p-6 shadow-sm">
              <Sun className="absolute -right-8 -top-8 h-36 w-36 text-amber-400/20" aria-hidden />
              <div className="relative">
                <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-amber-300">Your facility next</p>
                <h3 className="mt-2 text-2xl font-black leading-tight tracking-tight text-white">Planning a factory, hospital, school or warehouse plant?</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-300">Share facility type, monthly bill, roof area and city — quote after survey, with payback maths shown.</p>
              </div>
              <div className="relative mt-6 flex flex-col gap-2.5">
                <WhatsAppButton />
                <OutlineLink href="/contact">Send enquiry</OutlineLink>
              </div>
            </article>
          </div>
        </section>

        {/* Sector summary */}
        <section className={`border-y ${t.band}`}>
          <div className={`${CONTAINER} ${SECTION}`}>
            <SectionHead eyebrow="By sector" title="Where our plants are working" sub="Tap a sector to filter the full list below. Counts and capacity are computed from the named projects on this page." theme={t} />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {groupStats.map(g => (
                <button key={g.id} type="button" aria-pressed={group === g.id}
                  onClick={() => { setGroup(group === g.id ? 'all' : g.id); document.getElementById('all-projects')?.scrollIntoView({ behavior: 'smooth' }); }}
                  className={`rounded-2xl border p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${group === g.id ? 'border-blue-600 ring-2 ring-blue-600/25 ' + (isDay ? 'bg-blue-50' : 'bg-blue-500/10') : t.card}`}>
                  <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${t.iconChip}`}><g.icon className="h-5 w-5" /></span>
                  <span className={`mt-3 block text-lg font-black tracking-tight ${t.heading}`}>{g.label}</span>
                  <span className={`mt-1 block text-sm leading-relaxed ${t.body}`}>{g.blurb}</span>
                  <span className="mt-4 flex flex-wrap gap-1.5">
                    <span className={`rounded-full px-2.5 py-1 text-[13px] font-bold ${t.chip}`}>{g.count} projects</span>
                    <span className={`rounded-full px-2.5 py-1 text-[13px] font-bold ${t.chip}`}>{shortCapacity(g.capacity)} listed</span>
                  </span>
                </button>
              ))}
              <div className="relative overflow-hidden rounded-2xl shadow-sm">
                <img src={PAGE_MEDIA.warehouse} alt="Solar panels across a large warehouse roof" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent" />
                <div className="relative flex h-full min-h-[190px] flex-col justify-end p-5">
                  <p className="text-lg font-black tracking-tight text-white">Large roofs, serious load</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-200">Warehouses and cold storages turn clear roof into generation. Generic illustration.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* All projects + filters */}
        <section id="all-projects" className={`${CONTAINER} ${SECTION} scroll-mt-6`}>
          <SectionHead eyebrow="Full client list" title="All projects" sub="Filter by sector, city or plant size. Every card opens the project page with capacity, sector and location." theme={t} />
          <div className={`${CARD} ${t.card} p-4 sm:p-5`}>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center" aria-label="Project filters">
              <label className="flex flex-col gap-1.5 text-[13px] font-bold uppercase tracking-wide sm:flex-row sm:items-center sm:gap-2">
                <span className={t.body}>Sector</span>
                <select aria-label="Filter by sector" className={selectClass} value={sector} onChange={e => setSector(e.target.value)}>{sectors.map(s => <option key={s}>{s}</option>)}</select>
              </label>
              <label className="flex flex-col gap-1.5 text-[13px] font-bold uppercase tracking-wide sm:flex-row sm:items-center sm:gap-2">
                <span className={t.body}>City</span>
                <select aria-label="Filter by city" className={selectClass} value={city} onChange={e => setCity(e.target.value)}>{cities.map(s => <option key={s}>{s}</option>)}</select>
              </label>
              <label className="flex flex-col gap-1.5 text-[13px] font-bold uppercase tracking-wide sm:flex-row sm:items-center sm:gap-2">
                <span className={t.body}>Size</span>
                <select aria-label="Filter by size" className={selectClass} value={size} onChange={e => setSize(e.target.value)}>{['All sizes', '100 kW+', '50–99 kW', 'Under 50 kW'].map(s => <option key={s}>{s}</option>)}</select>
              </label>
              <span className={`text-sm font-semibold sm:ml-auto ${t.body}`} aria-live="polite">{filtered.length} of {projects.length} projects</span>
              {hasFilters && <button type="button" onClick={clearFilters} className="inline-flex min-h-[44px] items-center text-sm font-bold text-blue-700 hover:underline">Clear filters</button>}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className={`mt-6 rounded-2xl border border-dashed px-6 py-14 text-center ${isDay ? 'border-slate-300 bg-white' : 'border-slate-700 bg-white/[0.03]'}`}>
              <Package className={`mx-auto h-11 w-11 ${t.body}`} />
              <h3 className={`mt-4 text-lg font-black ${t.heading}`}>No projects match these filters</h3>
              <p className={`mx-auto mt-1 max-w-sm text-sm leading-relaxed ${t.body}`}>Try a different sector, city or size — or ask us about a plant like yours on WhatsApp.</p>
              <button type="button" onClick={clearFilters} className="mt-5 inline-flex min-h-[48px] items-center rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700">Clear filters</button>
            </div>
          ) : (
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map(p => (
                <li key={p.slug} className={`group flex flex-col overflow-hidden ${CARD} ${t.card} transition hover:-translate-y-0.5 hover:shadow-md`}>
                  <Link href={`/projects/${p.slug}`} aria-label={`${p.client} project`}><ProjectVisual p={p} /></Link>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className={`text-base font-black leading-snug tracking-tight ${t.heading}`}>
                        <Link href={`/projects/${p.slug}`} className="hover:text-blue-700">{p.client}</Link>
                      </h3>
                      <span className={`shrink-0 rounded-full px-2.5 py-1 text-[13px] font-black ${t.chip}`}>{shortCapacity(p.capacityKw)}</span>
                    </div>
                    <p className={`mt-2 flex items-start gap-1.5 text-sm leading-relaxed ${t.body}`}><MapPin className="mt-0.5 h-4 w-4 shrink-0" />{p.location}</p>
                    <p className={`mt-1 text-sm leading-relaxed ${t.body}`}>{p.sector} · {p.system}</p>
                    <div className="mt-auto flex flex-wrap items-center gap-x-4 pt-3">
                      <Link href={`/projects/${p.slug}`} className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-blue-700 hover:text-blue-800">View project <ArrowRight className="h-4 w-4" /></Link>
                      {p.proofUrl && <a href={p.proofUrl} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-[44px] items-center gap-1 text-sm font-semibold underline decoration-dotted underline-offset-4 ${t.body}`}>Client website <ExternalLink className="h-3.5 w-3.5" /></a>}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Process */}
        <section className={`border-y ${t.band}`}>
          <div className={`${CONTAINER} ${SECTION}`}>
            <SectionHead eyebrow="How a plant gets built" title="From bill study to commissioning" sub="The same route behind the projects above — sized to your load, with the maths shown before you commit." theme={t} />
            <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS.map((step, i) => (
                <li key={step.title} className={`${CARD} ${t.card} p-5`}>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-sm font-black text-white">{i + 1}</span>
                  <h3 className={`mt-3 text-base font-black tracking-tight ${t.heading}`}>{step.title}</h3>
                  <p className={`mt-1.5 text-sm leading-relaxed ${t.body}`}>{step.desc}</p>
                </li>
              ))}
            </ol>
            <div className={`mt-6 flex flex-col gap-3 rounded-2xl border p-5 sm:flex-row sm:items-center ${t.card}`}>
              <CheckCircle2 className="h-6 w-6 shrink-0 text-green-600" />
              <p className={`${BODY} ${t.body}`}>Home rooftop or PM Surya Ghar subsidy enquiry? That is handled by our sister company <strong className={t.heading}>AutoSys Indore</strong> — <a href="https://www.autosyssolar.com" className="font-semibold text-blue-700 underline decoration-dotted underline-offset-4">autosyssolar.com</a>. This page is commercial &amp; industrial work by Autosys Sunergy, A-1/C Pologround Industrial Area, Indore 452015.</p>
            </div>
          </div>
        </section>

        <div className="pt-10 sm:pt-14">
          <CtaBand title="Want a plant like these on your roof?" sub="Share your facility type, monthly bill, roof area and city. Quote after survey — no invented savings, payback maths shown." footnote="Autosys Sunergy · A-1/C, Pologround Industrial Area, Indore 452015">
            <WhatsAppButton />
            <CallButton outline />
            <OutlineLink href="/contact">Send enquiry</OutlineLink>
          </CtaBand>
        </div>
      </main>
      <Footer />
    </div>
  );
}
