'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, Briefcase, FileText, Home, Images, Map, Newspaper, Package, Users } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import Header from '@/components/home/Header';
import Footer from '@/components/home/Footer';
import {
  BODY, CARD, CONTAINER, CallButton, CtaBand, HeroBand, OutlineLink, PAGE_MEDIA,
  SECTION, SectionHead, WhatsAppButton, pageTheme,
} from '@/components/pages/design';
import { allServices } from '@/data/services';
import { allProducts } from '@/data/products';
import { allProjects, formatCapacity } from '@/data/projects';

/** HTML sitemap (redesign batch 3, 2027-01-01): grouped link cards. */
const GROUPS = [
  {
    category: 'Main Pages', icon: Home,
    links: [
      { name: 'Home', href: '/', description: 'Industrial & commercial solar EPC in Madhya Pradesh' },
      { name: 'About Us', href: '/about', description: 'Who we are and how we work' },
      { name: 'Why Us', href: '/unique', description: 'Why businesses choose Autosys Sunergy' },
      { name: 'Contact', href: '/contact', description: 'Industrial / dealer enquiry' },
    ],
  },
  {
    category: 'Services & Projects', icon: Briefcase,
    links: [
      { name: 'All Services', href: '/services', description: 'Industrial & commercial solar services' },
      { name: 'Projects', href: '/projects', description: '28 listed projects, 8.59 MW combined' },
      { name: 'Gallery', href: '/gallery', description: 'Client facilities & work areas, labelled' },
    ],
  },
  {
    category: 'Products & Supply', icon: Package,
    links: [
      { name: 'All Products', href: '/products', description: 'Panels, inverters, structures & accessories' },
      { name: 'Dealer Enquiry', href: '/contact', description: 'Bulk supply for dealers and vendors' },
    ],
  },
  {
    category: 'Company', icon: Users,
    links: [
      { name: 'Careers', href: '/careers', description: 'Roles we hire for in Indore' },
      { name: 'Responsibility & Community', href: '/csr', description: 'Safe work, local employment, awareness' },
      { name: 'Certifications', href: '/certifications', description: 'Documents shared on request' },
    ],
  },
  {
    category: 'Resources', icon: Newspaper,
    links: [
      { name: 'Blog', href: '/blog', description: 'Industrial solar guides and updates' },
      { name: 'Privacy Policy', href: '/privacy', description: 'How we protect your data' },
      { name: 'Terms of Service', href: '/terms', description: 'Terms and conditions' },
      { name: 'Sitemap', href: '/sitemap', description: 'Site navigation overview' },
    ],
  },
  {
    category: 'Sister Company', icon: Map,
    links: [
      { name: 'AutoSys Indore (Home Solar)', href: 'https://www.autosyssolar.com', description: 'Home rooftop solar & PM Surya Ghar subsidy' },
    ],
  },
];

/** Detail pages from the same arrays sitemap.xml submits (no drift):
 *  every service/product/project page is one click from here, so crawl
 *  depth stays shallow for search and AI engines. */
const DEEP = [
  {
    category: 'All Service Pages', icon: Briefcase,
    links: allServices.map((s) => ({ name: s.title, href: `/services/${s.id}` })),
  },
  {
    category: 'All Product Pages', icon: Package,
    links: allProducts.map((p) => ({ name: p.title, href: `/products/${p.id}` })),
  },
  {
    category: 'All Project Pages', icon: Images,
    links: allProjects.map((p) => ({
      name: `${p.client} — ${formatCapacity(p.capacityKw)}, ${p.city}`,
      href: `/projects/${p.slug}`,
    })),
  },
];

const QUICK = [
  { value: 'EPC', label: 'Industrial enquiry', href: '/services' },
  { value: 'B2B', label: 'Dealer supply', href: '/products' },
  { value: 'O&M', label: 'AMC support', href: '/services/industrial-solar-maintenance' },
  { value: 'MP', label: 'Madhya Pradesh', href: '/projects' },
];

export default function SitemapPage() {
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
      <Header isScrolled={isScrolled} nonSticky={true} />
      <HeroBand
        eyebrow="Sitemap"
        title={<>Every page, <span className="text-amber-300">one map.</span></>}
        sub="Navigate through all pages and sections of our website — services, projects, products, company pages and resources."
        image={PAGE_MEDIA.monitoring}
        imageAlt="Solar generation monitoring screens in a control room"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <WhatsAppButton />
          <OutlineLink href="/contact">Contact Autosys Sunergy</OutlineLink>
        </div>
      </HeroBand>

      <section className={`${CONTAINER} ${SECTION}`}>
        <SectionHead
          eyebrow="Site map"
          title="Browse by section"
          sub="Industrial and commercial solar for factories, warehouses, hospitals and schools — plus dealer supply across Madhya Pradesh."
          theme={t}
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {GROUPS.map((g) => (
            <div key={g.category} className={`${CARD} ${t.card} p-6`}>
              <div className="flex items-center gap-3">
                <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${t.iconChip}`}>
                  <g.icon className="h-5 w-5" />
                </span>
                <h2 className={`text-lg font-black tracking-tight ${t.heading}`}>{g.category}</h2>
              </div>
              <div className="mt-5 space-y-2">
                {g.links.map((l) => (
                  <Link
                    key={l.name}
                    href={l.href}
                    className={`group flex min-h-[56px] items-center justify-between gap-3 rounded-xl border px-4 py-3 transition ${isDay ? 'border-slate-200 hover:border-blue-300 hover:bg-blue-50' : 'border-white/10 hover:border-blue-400/50 hover:bg-white/5'}`}
                  >
                    <span>
                      <span className={`block text-[15px] font-bold ${t.heading}`}>{l.name}</span>
                      <span className={`mt-0.5 block text-[13px] leading-relaxed ${t.body}`}>{l.description}</span>
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-blue-600 transition group-hover:translate-x-0.5" />
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {DEEP.map((g) => (
            <div key={g.category} className={`${CARD} ${t.card} p-6`}>
              <div className="flex items-center gap-3">
                <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${t.iconChip}`}>
                  <g.icon className="h-5 w-5" />
                </span>
                <h2 className={`text-lg font-black tracking-tight ${t.heading}`}>{g.category}</h2>
              </div>
              <ul className="mt-5 space-y-1">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className={`flex min-h-[44px] items-center justify-between gap-3 rounded-lg px-3 py-2 text-[14px] font-semibold transition ${isDay ? 'text-slate-700 hover:bg-blue-50 hover:text-blue-700' : 'text-slate-200 hover:bg-white/5 hover:text-white'}`}
                    >
                      <span>{l.name}</span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-blue-600" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className={`mt-10 ${CARD} ${t.card} p-6 sm:p-8`}>
          <div className="flex items-center gap-3">
            <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${t.iconChip}`}>
              <Images className="h-5 w-5" />
            </span>
            <h2 className={`text-xl font-black tracking-tight sm:text-2xl ${t.heading}`}>Quick enquiry routes</h2>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {QUICK.map((q) => (
              <Link
                key={q.value}
                href={q.href}
                className={`flex min-h-[96px] flex-col justify-center rounded-2xl border px-5 py-4 text-center transition ${isDay ? 'border-slate-200 hover:border-blue-300 hover:bg-blue-50' : 'border-white/10 hover:border-blue-400/50 hover:bg-white/5'}`}
              >
                <span className="text-2xl font-black tracking-tight text-blue-600">{q.value}</span>
                <span className={`mt-1 text-[13px] font-semibold ${t.body}`}>{q.label}</span>
              </Link>
            ))}
          </div>
          <p className={`mt-5 flex items-start gap-2 ${BODY} ${t.body}`}>
            <FileText className="mt-1 h-4 w-4 shrink-0 text-blue-600" />
            Looking for a specific service, product or project page? Every detail page is linked directly above —
            home rooftop solar stays with our sister company AutoSys Indore at autosyssolar.com, call 8818880540.
          </p>
        </div>
      </section>

      <CtaBand
        title="Can't find what you're looking for?"
        sub="WhatsApp your electricity bill and roof area, or send an industrial / dealer enquiry — we will point you to the right page and the right team."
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
