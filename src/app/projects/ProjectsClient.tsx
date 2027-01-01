'use client';
import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Header from '@/components/home/Header';
import Footer from '@/components/home/Footer';
import { formatCapacity, type Project } from '@/data/projects';

const WA = 'https://wa.me/918818880540?text=' + encodeURIComponent('Hello Autosys Sunergy, I want a solar plant like your projects. Facility type, monthly bill, roof area, city:');

export default function ProjectsClient({ projects }: { projects: Project[] }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [sector, setSector] = useState('All sectors');
  const [city, setCity] = useState('All cities');
  const [size, setSize] = useState('All sizes');
  useEffect(() => { const f = () => setIsScrolled(window.scrollY > 50); window.addEventListener('scroll', f); return () => window.removeEventListener('scroll', f); }, []);
  const sectors = useMemo(() => ['All sectors', ...Array.from(new Set(projects.map(p => p.sector))).sort()], [projects]);
  const cities = useMemo(() => ['All cities', ...Array.from(new Set(projects.map(p => p.city))).sort()], [projects]);
  const total = projects.reduce((s, p) => s + p.capacityKw, 0);
  const featured = projects.filter(p => p.featured);
  const filtered = projects.filter(p =>
    (sector === 'All sectors' || p.sector === sector) &&
    (city === 'All cities' || p.city === city) &&
    (size === 'All sizes' || (size === '100 kW+' ? p.capacityKw >= 100 : size === '50–99 kW' ? p.capacityKw >= 50 && p.capacityKw < 100 : p.capacityKw < 50)));
  const sel = 'rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-800';
  return (
    <div className="min-h-screen bg-slate-50">
      <Header isScrolled={isScrolled} />
      <main className="mx-auto max-w-6xl px-6 pb-20 pt-28">
        <p className="text-sm font-bold uppercase tracking-widest text-blue-700">Our reputed clients</p>
        <h1 className="mt-2 text-4xl font-extrabold text-slate-900 md:text-5xl">Industrial &amp; Commercial Solar Projects in Madhya Pradesh</h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-700">
          On-grid solar plants for factories, universities, cold storages, hospitals, hotels and institutions across Indore, Ratlam, Jabalpur and Madhya Pradesh — {projects.length} named projects totalling {formatCapacity(total)} from the list below.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[[`${projects.length}`, 'Named client projects'], [formatCapacity(total), 'Combined listed capacity'], [`${cities.length - 1}`, 'Cities covered']].map(([v, l]) => (
            <div key={l} className="rounded-2xl bg-blue-800 p-6 text-white shadow"><p className="text-3xl font-extrabold">{v}</p><p className="mt-1 text-sm text-blue-100">{l}</p></div>
          ))}
        </div>

        <h2 className="mt-10 md:mt-14 text-2xl md:text-3xl font-bold text-slate-900">Featured projects</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map(p => (
            <article key={p.slug} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="relative aspect-video bg-slate-900">
                {p.facilityImage ? <img src={p.facilityImage} alt={`${p.client} facility`} className="h-full w-full object-cover" loading="lazy" decoding="async" /> : p.demoVideo ? <video src={p.demoVideo} poster={p.demoImage} muted loop playsInline preload="metadata" className="h-full w-full object-cover" /> : null}
                <span className="absolute left-3 top-3 rounded bg-black/70 px-2 py-1 text-xs font-bold text-white">{p.facilityImage ? 'CLIENT FACILITY PHOTO' : 'DEMO MEDIA'}</span>
                <span className="absolute bottom-3 right-3 rounded bg-blue-700 px-2 py-1 text-sm font-bold text-white">{formatCapacity(p.capacityKw)}</span>
              </div>
              <div className="p-5">
                <h3 className="text-lg md:text-xl font-bold text-slate-900"><Link href={`/projects/${p.slug}`} className="hover:text-blue-700">{p.client}</Link></h3>
                <p className="mt-1 text-sm text-slate-600">{p.sector} · {p.location}</p>
                <p className="mt-2 text-sm text-slate-700">{formatCapacity(p.capacityKw)} {p.system.toLowerCase()} for a {p.sector.toLowerCase()} facility in {p.city}.</p>
                <div className="mt-4 flex flex-wrap gap-3 text-sm font-semibold">
                  <Link href={`/projects/${p.slug}`} className="text-blue-700">View project →</Link>
                  {p.proofUrl && <a href={p.proofUrl} target="_blank" rel="noopener noreferrer" className="text-slate-600 underline">Client website</a>}
                  {p.mediaSource && <a href={p.mediaSourceUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-slate-500 underline">{p.mediaSource}</a>}
                </div>
              </div>
            </article>
          ))}
        </div>

        <h2 className="mt-10 md:mt-16 text-2xl md:text-3xl font-bold text-slate-900">All projects</h2>
        <div className="mt-5 flex flex-wrap gap-3" aria-label="Project filters">
          <select aria-label="Filter by sector" className={sel} value={sector} onChange={e => setSector(e.target.value)}>{sectors.map(s => <option key={s}>{s}</option>)}</select>
          <select aria-label="Filter by city" className={sel} value={city} onChange={e => setCity(e.target.value)}>{cities.map(s => <option key={s}>{s}</option>)}</select>
          <select aria-label="Filter by size" className={sel} value={size} onChange={e => setSize(e.target.value)}>{['All sizes', '100 kW+', '50–99 kW', 'Under 50 kW'].map(s => <option key={s}>{s}</option>)}</select>
          <span className="self-center text-sm text-slate-600">{filtered.length} projects</span>
        </div>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {filtered.map(p => (
            <li key={p.slug} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-lg font-bold text-slate-900"><Link href={`/projects/${p.slug}`} className="hover:text-blue-700">{p.client}</Link></h3>
                <span className="shrink-0 rounded-full bg-blue-50 px-3 py-1 text-sm font-extrabold text-blue-800">{formatCapacity(p.capacityKw)}</span>
              </div>
              <p className="mt-1 text-sm text-slate-600">{p.sector} · {p.location} · {p.system}</p>
              {p.proofUrl && <a href={p.proofUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm font-semibold text-slate-600 underline">Client official website</a>}
            </li>
          ))}
        </ul>

        <section className="mt-10 md:mt-16 rounded-2xl bg-blue-800 p-6 md:p-8 text-white">
          <h2 className="text-2xl font-bold">Planning a factory, hospital, school or warehouse solar plant?</h2>
          <p className="mt-2 text-blue-100">Share your facility type, monthly bill, roof area and city — quote after survey, no invented savings.</p>
          <div className="mt-5 flex flex-wrap gap-4">
            <a href={WA} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-green-600 px-6 py-3 font-semibold text-white">WhatsApp +91 88188 80540</a>
            <Link href="/contact" className="rounded-lg bg-white px-6 py-3 font-semibold text-blue-800">Send enquiry</Link>
            <Link href="/services" className="rounded-lg border border-white px-6 py-3 font-semibold text-white">Solar EPC services</Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
