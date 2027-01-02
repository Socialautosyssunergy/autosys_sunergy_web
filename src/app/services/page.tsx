'use client';
import React, { useState, useEffect, useMemo } from 'react';
import { useTheme } from '@/contexts/ThemeContext';
import { ArrowRight, CheckCircle, ChevronDown, MessageCircle, Phone } from 'lucide-react';
import Header from '@/components/home/Header';
import Footer from '@/components/home/Footer';
import Link from 'next/link';
import { userTypes, getServicesByUserType, sortServices } from '@/data/services';
import { getServicesWithFallback } from '@/lib/sanityCatalog';
import type { Service } from '@/data/services/types';
import { SERVICES_FAQS as FAQS } from '@/data/servicesFaqs';

const WHATSAPP_ENQUIRY_URL = 'https://wa.me/918818880540?text=Hello%20Autosys%20Sunergy%2C%20I%20want%20an%20industrial%2Fcommercial%20solar%20enquiry.%0AFacility%20type%3A%20%0AMonthly%20electricity%20bill%3A%20%0ARoof%20area%3A%20%0ACity%3A%20';

const PROCESS = [
  { step: '01', title: 'Survey', desc: 'Site, roof or land, load pattern and electricity bill review.' },
  { step: '02', title: 'Design', desc: 'Plant sizing, layout and a bill-linked proposal.' },
  { step: '03', title: 'Installation', desc: 'Structure, modules, inverter and safety systems.' },
  { step: '04', title: 'Net Metering', desc: 'DISCOM application, meter and grid synchronisation.' },
  { step: '05', title: 'AMC / O&M', desc: 'Monitoring, cleaning, maintenance and reporting.' },
];


export default function ServicesPage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeUserType, setActiveUserType] = useState('industrial');
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);
  const [sanityServices, setSanityServices] = useState<Service[] | null>(null);
  const { isDay } = useTheme();

  useEffect(() => {
    let cancelled = false;
    getServicesWithFallback().then(({ services, source }) => {
      if (!cancelled && source === 'sanity') setSanityServices(services);
    });
    const onScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => { cancelled = true; window.removeEventListener('scroll', onScroll); };
  }, []);

  const services = useMemo(() => {
    if (sanityServices) {
      const categories = activeUserType === 'industrial' ? ['industrial'] : ['commercial'];
      return sanityServices.filter((s) => s.sanityCategory && categories.includes(s.sanityCategory));
    }
    return sortServices(getServicesByUserType(activeUserType), 'recommended');
  }, [activeUserType, sanityServices]);

  const tradingServices = useMemo(
    () => sanityServices?.filter((s) => s.sanityCategory === 'trading') ?? [],
    [sanityServices]
  );

  const t = {
    bg: isDay ? 'bg-[#f7f9fc]' : 'bg-slate-950',
    heading: isDay ? 'text-slate-900' : 'text-white',
    body: isDay ? 'text-slate-600' : 'text-slate-300',
    card: isDay ? 'bg-white border-slate-200' : 'bg-white/5 border-white/10',
    chip: isDay ? 'bg-blue-50 text-blue-700' : 'bg-blue-500/15 text-blue-300',
  };

  const ServiceCard = ({ service }: { service: Service }) => (
    <article className={`group flex flex-col overflow-hidden rounded-2xl border ${t.card} shadow-sm transition hover:shadow-lg`}>
      <Link href={`/services/${service.id}`} className="relative block aspect-[16/10] overflow-hidden bg-slate-100">
        <img src={service.image} alt={service.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" decoding="async" />
        {(service.imageIsDemo ?? true) && (
          <span className="absolute bottom-2 left-2 rounded bg-black/60 px-1.5 py-0.5 text-xs font-semibold text-white">Demo image</span>
        )}
        {(service.isPopular || service.isFeatured) && (
          <span className="absolute right-2 top-2 rounded-full bg-blue-600 px-2 py-0.5 text-xs font-bold tracking-wide text-white">
            {service.isPopular ? 'POPULAR' : 'FEATURED'}
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-blue-600">{service.subcategory}</p>
        <h3 className={`text-lg font-bold leading-snug ${t.heading}`}>{service.title}</h3>
        <p className={`mt-2 line-clamp-2 text-sm leading-relaxed ${t.body}`}>{service.shortDesc}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {service.features.slice(0, 3).map((f) => (
            <span key={f} className={`rounded-full px-2 py-0.5 text-xs font-medium ${t.chip}`}>{f}</span>
          ))}
        </div>
        <div className="mt-auto pt-5">
          <p className={`mb-3 text-xs ${t.body}`}>{service.capacity} · Quote after survey</p>
          <div className="flex gap-2">
            <Link href={service.ctaLink || '/contact'} className="flex-1 rounded-xl bg-blue-600 px-3 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-blue-700">
              {service.ctaText || 'Start Enquiry'}
            </Link>
            <Link href={`/services/${service.id}`} className={`flex-1 rounded-xl border px-3 py-2.5 text-center text-sm font-semibold transition ${isDay ? 'border-slate-300 text-slate-700 hover:bg-slate-50' : 'border-white/20 text-slate-200 hover:bg-white/10'}`}>
              Details
            </Link>
          </div>
        </div>
      </div>
    </article>
  );

  return (
    <div className={`min-h-screen ${t.bg}`}>
      <Header isScrolled={isScrolled} nonSticky={true} />
      {/* Delivery process as HowTo from the same PROCESS array the page
          renders, so schema never drifts. No timeline or price claim:
          both are fixed per facility in the site-specific proposal. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'HowTo',
            name: 'How an industrial or commercial solar plant is delivered — Autosys Sunergy, Indore',
            description:
              'Autosys Sunergy Pvt. Ltd. (industrial and commercial solar EPC, Indore) delivers factory, warehouse, hospital and school solar plants in five steps, from survey to AMC/O&M. Home rooftop solar is handled by sister company AutoSys Indore (autosyssolar.com). Call/WhatsApp 8818880540.',
            url: 'https://www.autosyssunergy.com/services',
            step: PROCESS.map((p, i) => ({
              '@type': 'HowToStep',
              position: i + 1,
              name: p.title,
              text: p.desc,
              url: `https://www.autosyssunergy.com/services#process`,
            })),
          }),
        }}
      />

      {/* Compact hero */}
      <section className="mx-auto max-w-7xl px-4 pb-8 pt-10 sm:px-6 sm:pt-14">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-blue-600">Solar Services</p>
        <h1 className={`max-w-3xl text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl ${t.heading}`}>
          Solar EPC for industry &amp; business.
        </h1>
        <p className={`mt-4 max-w-2xl text-base leading-relaxed sm:text-lg ${t.body}`}>
          For factories, warehouses, hospitals, schools and commercial buildings — sized from your electricity bill, load and roof. From Indore, Madhya Pradesh.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700">
            Start an Enquiry <ArrowRight className="h-4 w-4" />
          </Link>
          <a href={WHATSAPP_ENQUIRY_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-700">
            <MessageCircle className="h-4 w-4" /> WhatsApp 8818880540
          </a>
        </div>
      </section>

      {/* Services immediately below hero */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="mb-6 flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Facility type">
          {userTypes.map((ut) => (
            <button
              key={ut.id}
              role="tab"
              aria-selected={activeUserType === ut.id}
              onClick={() => setActiveUserType(ut.id)}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition ${
                activeUserType === ut.id
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                  : isDay ? 'bg-white text-slate-700 ring-1 ring-slate-200 hover:ring-slate-400' : 'bg-white/5 text-slate-200 ring-1 ring-white/15 hover:ring-white/40'
              }`}
            >
              {ut.id === 'small-business' ? 'Commercial' : ut.id === 'company' ? 'Corporate & Institutions' : 'Industrial'}
            </button>
          ))}
        </div>

        {services.length === 0 ? (
          <div className={`rounded-2xl border p-10 text-center ${t.card}`}>
            <p className={`font-semibold ${t.heading}`}>No services in this category yet.</p>
            <p className={`mt-1 text-sm ${t.body}`}>Share your facility details and we will advise the right scope.</p>
            <a href={WHATSAPP_ENQUIRY_URL} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block rounded-xl bg-green-600 px-5 py-2.5 text-sm font-semibold text-white">Ask on WhatsApp</a>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => <ServiceCard key={service.id} service={service} />)}
          </div>
        )}

        {tradingServices.length > 0 && (
          <div className="mt-14">
            <h2 className={`text-2xl font-bold tracking-tight sm:text-3xl ${t.heading}`}>Trading / Dealer Supply</h2>
            <p className={`mt-2 max-w-2xl text-sm sm:text-base ${t.body}`}>
              Bulk supply for dealers, installers and EPC companies — rate and stock confirmed on enquiry. See <Link href="/products" className="font-semibold text-blue-600 underline">Products</Link>.
            </p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {tradingServices.map((service) => <ServiceCard key={service.id} service={service} />)}
            </div>
          </div>
        )}
      </section>

      {/* All services index: every detail page linked in server HTML, not only the active tab.
          Commercial/corporate variants were reachable only via sitemap before this. */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6" aria-label="All solar services">
        <h2 className={`text-2xl font-black tracking-tight sm:text-3xl ${t.heading}`}>All solar services</h2>
        <p className={`mt-2 max-w-2xl text-sm sm:text-base ${t.body}`}>
          Industrial, commercial and corporate solar EPC from Autosys Sunergy, Indore — quote after survey. Call 8818880540.
          Home rooftop solar is handled by our sister company Autosys Indore at autosyssolar.com.
        </p>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {userTypes.map((ut) => (
            <div key={ut.id}>
              <h3 className={`font-bold ${t.heading}`}>{ut.label} solar</h3>
              <ul className="mt-3 space-y-2">
                {sortServices(getServicesByUserType(ut.id), 'recommended').map((service) => (
                  <li key={service.id}>
                    <Link href={`/services/${service.id}`} className="text-sm font-medium text-blue-600 underline-offset-2 hover:underline">
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section id="process" className={`border-y ${isDay ? 'border-slate-200 bg-white' : 'border-white/10 bg-white/[0.03]'}`}>
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20">
          <h2 className={`text-2xl font-black tracking-tight sm:text-3xl lg:text-4xl ${t.heading}`}>One partner, survey to AMC.</h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {PROCESS.map((p) => (
              <div key={p.step}>
                <p className="text-sm font-black tracking-widest text-blue-600">{p.step}</p>
                <h3 className={`mt-2 font-bold ${t.heading}`}>{p.title}</h3>
                <p className={`mt-1 text-sm leading-relaxed ${t.body}`}>{p.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {[
              'Sized from your bill, load and roof — not a standard package.',
              'Payback calculated from your tariff in the proposal, not advertised.',
              'Net metering and AMC scope defined in writing before you sign.',
            ].map((point) => (
              <p key={point} className={`flex gap-2 text-sm leading-relaxed ${t.body}`}>
                <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" /> {point}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-20">
        <h2 className={`text-2xl font-black tracking-tight sm:text-3xl lg:text-4xl ${t.heading}`}>Questions, answered plainly.</h2>
        <div className="mt-8 divide-y divide-slate-200 dark:divide-white/10">
          {FAQS.map((faq, i) => (
            <div key={faq.question}>
              <button
                onClick={() => setExpandedFAQ(expandedFAQ === i ? null : i)}
                aria-expanded={expandedFAQ === i}
                className={`flex w-full items-center justify-between gap-4 py-4 text-left font-semibold ${t.heading}`}
              >
                {faq.question}
                <ChevronDown className={`h-5 w-5 shrink-0 transition ${expandedFAQ === i ? 'rotate-180' : ''}`} />
              </button>
              {/* Answer stays in the DOM (hidden when collapsed) so crawlers/AEO read the same text the FAQ schema carries. */}
              <p hidden={expandedFAQ !== i} className={`pb-5 text-sm leading-relaxed sm:text-base ${t.body}`}>{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="rounded-3xl bg-slate-900 px-6 py-12 text-center sm:px-12">
          <h2 className="text-2xl font-black tracking-tight text-white sm:text-3xl lg:text-4xl">Share four things. We take it from there.</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Facility type, monthly electricity bill, roof area and city — enough for us to judge fit and size a plant.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <a href={WHATSAPP_ENQUIRY_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-700">
              <MessageCircle className="h-4 w-4" /> WhatsApp 8818880540
            </a>
            <a href="tel:+918818880540" className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
              <Phone className="h-4 w-4" /> Call 8818880540
            </a>
            <Link href="/projects" className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
              See Projects <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <p className="mt-6 text-xs text-slate-400">
            Home rooftop solar or PM Surya Ghar subsidy? Visit our sister company{' '}
            <a href="https://www.autosyssolar.com" className="font-semibold text-white underline">Autosys Indore (autosyssolar.com)</a>.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
