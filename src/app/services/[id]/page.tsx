'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  Factory,
  MessageCircle,
  Phone,
  ShieldCheck,
  TrendingUp,
  Zap,
} from 'lucide-react';
import Header from '@/components/home/Header';
import Footer from '@/components/home/Footer';
import { useTheme } from '@/contexts/ThemeContext';
import {
  getServiceDetailWithFallback,
  getStaticServiceDetail,
  getYouTubeEmbedUrl,
} from '@/lib/sanityCatalog';
import type { Service } from '@/data/services/types';

// Service detail reads Sanity first and falls back to src/data/services
// when Sanity has no matching published service. No reviews, case
// studies, project counts or ratings are published until verified real
// project material is available; media shown is labelled demo media
// unless the catalogue entry marks it as real (imageIsDemo === false).

const WHATSAPP_NUMBER = '918818880540';

const whatsappEnquiryUrl = (serviceTitle: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hello Autosys Sunergy, I want an industrial/commercial solar enquiry for ${serviceTitle}.\nFacility type: \nMonthly electricity bill: \nRoof area: \nCity: `
  )}`;

const SERVICE_FAQS = [
  {
    question: 'What decides the cost of an industrial or commercial solar plant?',
    answer:
      'Plant size, module and inverter selection, mounting structure and roof/land condition, cable and evacuation distance, net-metering and approval scope, and whether battery storage is included. We therefore quote after a site survey and bill review instead of publishing a generic per-kW rate.',
  },
  {
    question: 'How is payback calculated?',
    answer:
      'Payback is plant cost divided by annual bill saving. Saving depends on your tariff, daytime self-consumption, export credit for surplus units and actual site generation, so we calculate it from your electricity bill and load pattern in the proposal rather than advertising a fixed period.',
  },
  {
    question: 'How does net metering work with MPPKVVCL in Indore / Madhya Pradesh?',
    answer:
      'Solar power is used on site first and surplus is exported through a bi-directional meter, with bill adjustment as per the DISCOM prevailing rules. Application, approvals, meter and grid synchronisation with MPPKVVCL (or your local DISCOM) are supported as part of the EPC scope, subject to DISCOM approval and timelines.',
  },
  {
    question: 'What does AMC / O&M cover?',
    answer:
      'A scope agreed in writing: scheduled cleaning, preventive inspection and electrical checks, generation monitoring, fault reporting and corrective action, with performance reporting. Visit frequency and response terms are stated in the AMC.',
  },
  {
    question: 'What happens during a power cut? Do I need hybrid?',
    answer:
      'A standard grid-tied plant shuts down during a power cut for grid safety — bill reduction, but no backup. A hybrid plant with battery storage can keep agreed critical loads running; battery size follows critical load and required backup duration, defined in the design.',
  },
  {
    question: 'I need home rooftop solar / PM Surya Ghar subsidy. Who should I contact?',
    answer:
      'Autosys Sunergy serves industrial and commercial facilities. For home rooftop solar and PM Surya Ghar subsidy, visit our sister company Autosys Indore at autosyssolar.com.',
  },
];

// Default EPC journey, used only when the catalogue entry carries no
// process steps of its own: Survey → Design → Installation →
// Net Metering → AMC / O&M.
const DEFAULT_PROCESS = [
  {
    title: 'Survey',
    description:
      'Site, roof/land, load and electricity-bill review to judge fit and sizing inputs.',
  },
  {
    title: 'Design',
    description:
      'Plant sizing and layout, with estimated generation, bill impact and payback logic from your tariff.',
  },
  {
    title: 'Installation',
    description: 'Structure, modules, inverter and safety systems installed and tested.',
  },
  {
    title: 'Net Metering',
    description:
      'DISCOM application, bi-directional meter and grid synchronisation support, subject to approval.',
  },
  {
    title: 'AMC / O&M',
    description:
      'Monitoring, cleaning, preventive maintenance and reporting under a defined AMC scope.',
  },
];

function processStepsFor(service: Service) {
  if (service.processStepDetails?.length) {
    return service.processStepDetails.map((step, index) => ({
      title: step.title,
      description:
        step.description?.trim() ||
        DEFAULT_PROCESS[index]?.description ||
        'Scope confirmed in the proposal.',
    }));
  }
  if (service.processSteps?.length) {
    return service.processSteps.map((step, index) => {
      const separator = step.indexOf(' — ');
      if (separator > 0) {
        return {
          title: step.slice(0, separator).trim(),
          description: step.slice(separator + 3).trim(),
        };
      }
      return {
        title: step,
        description:
          DEFAULT_PROCESS[index]?.description || 'Scope confirmed in the proposal.',
      };
    });
  }
  return DEFAULT_PROCESS;
}

export default function ServiceDetailPage() {
  const params = useParams();
  const { isDay } = useTheme();
  const serviceId = params?.id as string;

  const [isScrolled, setIsScrolled] = useState(false);
  // Initial render from the static catalogue so server HTML carries the
  // full content (SEO/AEO); Sanity refresh below still wins after mount.
  const [detail, setDetail] = useState<{
    service: Service;
    related: Service[];
  } | null>(() => (serviceId ? getStaticServiceDetail(serviceId) : null));
  const [detailChecked, setDetailChecked] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    let cancelled = false;
    if (!serviceId) {
      setDetailChecked(true);
      return;
    }
    // Sanity first, static catalogue as fallback (see sanityCatalog.ts).
    getServiceDetailWithFallback(serviceId)
      .then((result) => {
        if (cancelled) return;
        setDetail(
          result ? { service: result.service, related: result.related } : null
        );
        setDetailChecked(true);
      })
      .catch(() => {
        if (!cancelled) setDetailChecked(true);
      });
    return () => {
      cancelled = true;
    };
  }, [serviceId]);

  /* ---- theme helpers (matched to the products catalogue) ---- */
  const page = isDay ? 'bg-slate-50 text-slate-900' : 'bg-slate-950 text-slate-100';
  const muted = isDay ? 'text-slate-600' : 'text-slate-400';
  const card = isDay
    ? 'bg-white border-slate-200 shadow-[0_1px_2px_rgba(15,23,42,0.05)]'
    : 'bg-slate-900 border-slate-800';
  const chip = isDay ? 'bg-slate-100 text-slate-700' : 'bg-slate-800 text-slate-300';
  const divider = isDay ? 'border-slate-100' : 'border-slate-800';
  const accentText = isDay ? 'text-blue-700' : 'text-blue-400';
  const skeletonBlock = isDay ? 'bg-slate-200' : 'bg-slate-800';

  const shell = (children: React.ReactNode) => (
    <div
      className={`min-h-screen overflow-x-clip pb-[calc(4.75rem+env(safe-area-inset-bottom))] md:pb-0 ${page}`}
    >
      <Header isScrolled={isScrolled} nonSticky={true} />
      {children}
      <Footer />
    </div>
  );

  /* ---- loading skeleton ---- */
  if (!detailChecked && !detail) {
    return shell(
      <main
        aria-busy="true"
        aria-label="Loading service details"
        className="mx-auto w-full max-w-7xl px-4 pb-10 pt-5 sm:px-6 sm:pt-8 lg:px-8"
      >
        <div className="animate-pulse">
          <div className={`h-4 w-48 max-w-full rounded ${skeletonBlock}`} />
          <div className="mt-5 grid gap-6 lg:grid-cols-2 lg:gap-10">
            <div
              className={`aspect-[4/3] w-full rounded-2xl border ${card} ${skeletonBlock}`}
            />
            <div>
              <div className={`h-3 w-28 rounded ${skeletonBlock}`} />
              <div className={`mt-3 h-8 w-full rounded ${skeletonBlock}`} />
              <div className={`mt-2 h-8 w-2/3 rounded ${skeletonBlock}`} />
              <div className={`mt-4 h-4 w-full rounded ${skeletonBlock}`} />
              <div className={`mt-2 h-4 w-5/6 rounded ${skeletonBlock}`} />
              <div className="mt-6 grid grid-cols-2 gap-3">
                {[0, 1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className={`h-20 rounded-xl border ${card} ${skeletonBlock}`}
                  />
                ))}
              </div>
              <div className={`mt-6 h-12 w-full rounded-lg ${skeletonBlock}`} />
            </div>
          </div>
          <div className={`mt-8 h-40 rounded-2xl border ${card} ${skeletonBlock}`} />
        </div>
      </main>
    );
  }

  const service = detail?.service;
  const related = detail?.related ?? [];

  /* ---- not found ---- */
  if (!service) {
    return shell(
      <main className="mx-auto w-full max-w-7xl px-4 pb-12 pt-5 sm:px-6 sm:pt-8 lg:px-8">
        <nav aria-label="Breadcrumb" className={`text-[13px] ${muted}`}>
          <Link href="/" className="hover:text-blue-700">
            Home
          </Link>
          <ChevronRight className="mx-1 inline h-3.5 w-3.5 align-[-2px]" />
          <Link href="/services" className="hover:text-blue-700">
            Services
          </Link>
        </nav>
        <div
          className={`mx-auto mt-10 max-w-xl rounded-2xl border px-5 py-10 text-center sm:px-8 ${card}`}
        >
          <h1 className="text-2xl font-bold tracking-tight">Service not found</h1>
          <p className={`mt-3 text-[15px] leading-relaxed ${muted}`}>
            This service may have been renamed or removed. Browse the current
            industrial and commercial services, or send us your facility
            details and we will point you to the right one.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/services"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 text-sm font-semibold text-white transition-colors hover:bg-blue-800"
            >
              View all services <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={whatsappEnquiryUrl('industrial/commercial solar')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-green-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-green-700"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp enquiry
            </a>
          </div>
        </div>
      </main>
    );
  }

  const faqs = service.faqs?.length ? service.faqs : SERVICE_FAQS;
  const process = processStepsFor(service);
  const specifications = Object.entries(service.specifications ?? {}).filter(
    ([, value]) => value?.trim()
  );
  const infoCards = [
    { label: 'Capacity', value: service.capacity, icon: Zap },
    { label: 'Duration', value: service.duration, icon: Clock },
    { label: 'Warranty', value: service.warranty, icon: ShieldCheck },
    { label: 'Bill saving', value: service.savings, icon: TrendingUp },
  ].filter((item) => item.value?.trim());
  const enquiryHref = service.ctaLink || '/contact';
  const enquiryLabel = service.ctaText || 'Enquire';
  const whatsappHref = whatsappEnquiryUrl(service.title);
  const videoEmbed = getYouTubeEmbedUrl(service.videoUrl);

  const sectionHeading = (eyebrow: string, title: string) => (
    <div className="mb-4 sm:mb-5">
      <p
        className={`text-[11px] font-bold uppercase tracking-[0.14em] ${accentText}`}
      >
        {eyebrow}
      </p>
      <h2 className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">{title}</h2>
    </div>
  );

  return (
    <div
      className={`min-h-screen overflow-x-clip pb-[calc(4.75rem+env(safe-area-inset-bottom))] md:pb-0 ${page}`}
    >
      <Header isScrolled={isScrolled} nonSticky={true} />

      <main className="mx-auto w-full max-w-7xl px-4 pb-10 pt-5 sm:px-6 sm:pb-14 sm:pt-8 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className={`flex min-w-0 items-center gap-1 text-[13px] ${muted}`}
        >
          <Link href="/" className="shrink-0 py-1 hover:text-blue-700">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <Link href="/services" className="shrink-0 py-1 hover:text-blue-700">
            Services
          </Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span
            aria-current="page"
            className={`min-w-0 truncate py-1 font-semibold ${accentText}`}
          >
            {service.title}
          </span>
        </nav>

        {/* Hero */}
        <section className="mt-4 grid gap-6 sm:mt-6 lg:grid-cols-2 lg:items-start lg:gap-10">
          <div
            className={`relative aspect-[4/3] w-full overflow-hidden rounded-2xl border lg:aspect-[5/4] ${card}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={service.image}
              alt={service.title}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover"
            />
            {service.category && (
              <span className="absolute left-3 top-3 max-w-[calc(100%-1.5rem)] truncate rounded-md bg-blue-700 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-white">
                {service.category}
              </span>
            )}
            {(service.imageIsDemo ?? true) && (
              <span className="absolute bottom-3 left-3 rounded bg-black/60 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
                Demo media
              </span>
            )}
          </div>

          <div className="min-w-0">
            {service.subcategory && (
              <p
                className={`text-[11px] font-bold uppercase tracking-[0.14em] ${accentText}`}
              >
                {service.subcategory}
              </p>
            )}
            <h1 className="mt-1.5 break-words text-[28px] font-bold leading-[1.15] tracking-tight sm:text-4xl">
              {service.title}
            </h1>
            {service.shortDesc && (
              <p className={`mt-3 text-[15px] leading-relaxed sm:text-base ${muted}`}>
                {service.shortDesc}
              </p>
            )}

            {/* Price + primary CTAs */}
            <div className={`mt-5 rounded-2xl border p-4 sm:p-5 ${card}`}>
              <p className={`text-[11px] font-bold uppercase tracking-[0.14em] ${muted}`}>
                Price
              </p>
              <p className={`mt-1 break-words text-xl font-bold sm:text-2xl ${accentText}`}>
                {service.price || 'Quote after survey'}
              </p>
              <p className={`mt-1.5 text-[13px] leading-relaxed ${muted}`}>
                Sized from your electricity bill, load pattern and usable
                roof/land — the proposal shows the estimate before you decide.
              </p>
              <div className="mt-4 grid grid-cols-1 gap-2.5 min-[480px]:grid-cols-2">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-green-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-green-700"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  WhatsApp enquiry
                </a>
                <Link
                  href={enquiryHref}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 text-sm font-semibold text-white transition-colors hover:bg-blue-800"
                >
                  {enquiryLabel} <ArrowRight className="h-4 w-4 shrink-0" />
                </Link>
              </div>
              <p className={`mt-3 text-[13px] leading-relaxed ${muted}`}>
                On WhatsApp, share facility type, monthly electricity bill,
                roof area and city — or call{' '}
                <a
                  href={`tel:+${WHATSAPP_NUMBER}`}
                  className={`font-semibold underline underline-offset-2 ${accentText}`}
                >
                  +91 8818880540
                </a>
                .
              </p>
            </div>

            {/* Capacity / duration / warranty / savings */}
            {infoCards.length > 0 && (
              <div className="mt-4 grid grid-cols-2 gap-3">
                {infoCards.map((item) => (
                  <div key={item.label} className={`rounded-xl border p-3.5 ${card}`}>
                    <div className="flex items-center gap-1.5">
                      <item.icon
                        className={`h-4 w-4 shrink-0 ${accentText}`}
                        aria-hidden="true"
                      />
                      <p
                        className={`text-[11px] font-bold uppercase tracking-wider ${muted}`}
                      >
                        {item.label}
                      </p>
                    </div>
                    <p className="mt-1.5 break-words text-[13px] font-semibold leading-snug">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Overview */}
        {service.description && service.description !== service.shortDesc && (
          <section className="mt-10 sm:mt-14">
            {sectionHeading('Overview', 'What this covers')}
            <div className={`rounded-2xl border p-5 sm:p-6 ${card}`}>
              <p className={`text-[15px] leading-relaxed sm:text-base ${muted}`}>
                {service.description}
              </p>
              <p className={`mt-3 text-[15px] leading-relaxed sm:text-base ${muted}`}>
                Payback logic: plant cost divided by annual bill saving, where
                saving depends on your tariff, daytime self-consumption,
                export credit and site generation. We calculate it from your
                bill in the proposal — no fixed period is advertised.
              </p>
            </div>
          </section>
        )}

        {/* Benefits, features, who it is for */}
        <section className="mt-10 grid gap-4 sm:mt-14 sm:gap-6 lg:grid-cols-2">
          {service.benefits?.length > 0 && (
            <div className={`rounded-2xl border p-5 sm:p-6 ${card}`}>
              {sectionHeading('Outcomes', 'What you get')}
              <ul className="space-y-3">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-600/15">
                      <Check
                        className="h-3.5 w-3.5 text-green-600"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="min-w-0 break-words text-[15px] leading-relaxed">
                      {benefit}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex min-w-0 flex-col gap-4 sm:gap-6">
            {service.features?.length > 0 && (
              <div className={`rounded-2xl border p-5 sm:p-6 ${card}`}>
                {sectionHeading('Included', 'Features')}
                <ul className="flex flex-wrap gap-2">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className={`max-w-full break-words rounded-full px-3 py-1.5 text-[13px] font-medium ${chip}`}
                    >
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {service.targetCustomers?.length > 0 && (
              <div className={`rounded-2xl border p-5 sm:p-6 ${card}`}>
                {sectionHeading('Fit', "Who it's for")}
                <ul className="grid grid-cols-1 gap-2.5 min-[480px]:grid-cols-2">
                  {service.targetCustomers.map((customer) => (
                    <li
                      key={customer}
                      className={`flex items-center gap-2.5 rounded-lg px-3 py-2.5 ${chip}`}
                    >
                      <Factory
                        className={`h-4 w-4 shrink-0 ${accentText}`}
                        aria-hidden="true"
                      />
                      <span className="min-w-0 break-words text-[13px] font-semibold leading-snug">
                        {customer}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>

        {/* Process */}
        <section className="mt-10 sm:mt-14">
          {sectionHeading(
            'Process',
            'Survey → Design → Installation → Net Metering → AMC'
          )}
          <div className={`rounded-2xl border p-5 sm:p-6 ${card}`}>
            <ol className="relative">
              {process.map((step, index) => (
                <li
                  key={`${step.title}-${index}`}
                  className="relative flex gap-4 pb-6 last:pb-0 sm:gap-5"
                >
                  {index < process.length - 1 && (
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-0 left-[17px] top-10 w-px sm:left-[19px] ${
                        isDay ? 'bg-slate-200' : 'bg-slate-800'
                      }`}
                    />
                  )}
                  <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-700 text-sm font-bold text-white sm:h-10 sm:w-10">
                    {index + 1}
                  </span>
                  <div className="min-w-0 pt-1.5">
                    <h3 className="break-words text-[15px] font-bold leading-snug sm:text-base">
                      {step.title}
                    </h3>
                    <p
                      className={`mt-1 break-words text-sm leading-relaxed ${muted}`}
                    >
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Specifications */}
        {specifications.length > 0 && (
          <section className="mt-10 sm:mt-14">
            {sectionHeading('Details', 'Specifications')}
            <div className={`overflow-hidden rounded-2xl border ${card}`}>
              <dl className={`divide-y ${divider}`}>
                {specifications.map(([key, value]) => (
                  <div
                    key={key}
                    className="flex flex-col gap-0.5 px-5 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 sm:px-6"
                  >
                    <dt
                      className={`shrink-0 text-[13px] font-bold uppercase tracking-wide ${muted}`}
                    >
                      {key}
                    </dt>
                    <dd className="min-w-0 break-words text-[15px] font-medium leading-relaxed sm:text-right">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        )}

        {/* Service video — only when one is published in Sanity */}
        {service.videoUrl && (
          <section className="mt-10 sm:mt-14">
            {sectionHeading('Watch', 'Service video')}
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-slate-800 bg-black">
              {videoEmbed ? (
                <iframe
                  src={videoEmbed}
                  title={service.title}
                  loading="lazy"
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <video
                  src={service.videoUrl}
                  poster={service.image}
                  className="h-full w-full object-cover"
                  controls
                  playsInline
                  preload="metadata"
                />
              )}
            </div>
          </section>
        )}

        {/* FAQ — schema built from the same faqs array that renders
            below (Sanity faqs when present, SERVICE_FAQS fallback), so
            FAQPage markup can never drift from visible text. Answers
            stay in the DOM (hidden when collapsed) for crawlers/AEO. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: { '@type': 'Answer', text: faq.answer },
              })),
            }),
          }}
        />
        <section className="mt-10 sm:mt-14">
          {sectionHeading('Questions', 'Frequently asked questions')}
          <div className={`overflow-hidden rounded-2xl border ${card}`}>
            <div className={`divide-y ${divider}`}>
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      className="flex min-h-14 w-full items-center justify-between gap-3 px-5 py-3 text-left sm:px-6"
                    >
                      <span className="min-w-0 break-words text-[15px] font-semibold leading-snug">
                        {faq.question}
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-5 w-5 shrink-0 transition-transform duration-200 ${accentText} ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <p
                        hidden={!isOpen}
                        className={`break-words px-5 pb-5 text-sm leading-relaxed sm:px-6 sm:text-[15px] ${muted}`}
                      >
                        {faq.answer}
                      </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Final CTA + sister company */}
        <section className="mt-10 sm:mt-14">
          <div className="rounded-2xl bg-blue-700 px-5 py-7 text-white sm:px-8 sm:py-9">
            <h2 className="break-words text-xl font-bold tracking-tight sm:text-2xl">
              Ready to size a plant for your facility?
            </h2>
            <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-blue-100">
              Share facility type, monthly electricity bill, roof area and
              city — we will judge fit and take it to survey and a bill-linked
              proposal.
            </p>
            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-green-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-green-700"
              >
                <MessageCircle className="h-4 w-4 shrink-0" /> WhatsApp enquiry
              </a>
              <Link
                href={enquiryHref}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-white px-5 text-sm font-semibold text-blue-800 transition-colors hover:bg-blue-50"
              >
                {enquiryLabel} <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>
              <a
                href={`tel:+${WHATSAPP_NUMBER}`}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-blue-300 px-5 text-sm font-semibold text-white transition-colors hover:bg-blue-800"
              >
                <Phone className="h-4 w-4 shrink-0" /> +91 8818880540
              </a>
            </div>
          </div>
          <p className={`mt-4 text-center text-sm leading-relaxed ${muted}`}>
            Looking for home rooftop solar or PM Surya Ghar subsidy? Visit our
            sister company{' '}
            <a
              href="https://www.autosyssolar.com"
              target="_blank"
              rel="noopener noreferrer"
              className={`font-semibold underline underline-offset-2 ${accentText}`}
            >
              Autosys Indore — autosyssolar.com
            </a>
            .
          </p>
        </section>

        {/* Related services */}
        {related.length > 0 && (
          <section className="mt-10 sm:mt-14">
            {sectionHeading('Explore', 'Related services')}
            <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0 lg:-mx-0 lg:px-0">
              {related.map((relatedService) => (
                <Link
                  key={relatedService.id}
                  href={`/services/${relatedService.id}`}
                  className={`group flex w-[78%] max-w-[320px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border transition-all duration-200 hover:-translate-y-0.5 md:w-auto md:max-w-none ${
                    isDay
                      ? 'hover:border-blue-300 hover:shadow-[0_12px_32px_-12px_rgba(15,23,42,0.22)]'
                      : 'hover:border-blue-500/60 hover:shadow-[0_12px_32px_-12px_rgba(59,130,246,0.35)]'
                  } ${card}`}
                >
                  <span className="relative block aspect-[16/10] w-full overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={relatedService.image}
                      alt={relatedService.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                    {(relatedService.imageIsDemo ?? true) && (
                      <span className="absolute bottom-2 left-3 rounded bg-black/60 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
                        Demo media
                      </span>
                    )}
                  </span>
                  <span className="flex flex-1 flex-col p-4 sm:p-5">
                    {relatedService.subcategory && (
                      <span
                        className={`text-[11px] font-semibold uppercase tracking-wider ${muted}`}
                      >
                        {relatedService.subcategory}
                      </span>
                    )}
                    <span className="mt-1 line-clamp-2 break-words text-[15px] font-semibold leading-snug">
                      {relatedService.title}
                    </span>
                    {relatedService.shortDesc && (
                      <span
                        className={`mt-1.5 line-clamp-2 break-words pb-4 text-[13px] leading-relaxed ${muted}`}
                      >
                        {relatedService.shortDesc}
                      </span>
                    )}
                    <span
                      className={`mt-auto flex items-center justify-between gap-2 border-t pt-3 ${divider}`}
                    >
                      <span
                        className={`min-w-0 break-words text-sm font-bold ${accentText}`}
                      >
                        {relatedService.price || 'Quote after survey'}
                      </span>
                      <ArrowRight
                        className={`h-4 w-4 shrink-0 ${muted}`}
                        aria-hidden="true"
                      />
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />

      {/* Sticky enquiry bar — mobile only */}
      <div
        className={`fixed inset-x-0 bottom-0 z-50 border-t backdrop-blur md:hidden ${
          isDay
            ? 'border-slate-200 bg-white/95'
            : 'border-slate-800 bg-slate-900/95'
        }`}
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        <div className="grid grid-cols-2 gap-2.5 px-4 py-2.5">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-green-600 px-3 text-sm font-semibold text-white transition-colors hover:bg-green-700"
          >
            <MessageCircle className="h-4 w-4 shrink-0" /> WhatsApp
          </a>
          <Link
            href={enquiryHref}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-blue-700 px-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800"
          >
            Enquire <ArrowRight className="h-4 w-4 shrink-0" />
          </Link>
        </div>
      </div>
    </div>
  );
}
