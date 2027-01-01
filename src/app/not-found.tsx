import Link from 'next/link';
import { ArrowRight, Briefcase, Factory, Home, Package, Phone, MessageCircle } from 'lucide-react';

export const metadata = { title: 'Page Not Found | Autosys Sunergy', robots: { index: false } };

/**
 * 404 (redesign batch 3, 2027-01-01). Server component — no theme hook,
 * so it uses the dark hero-band treatment that works in both themes.
 * Metadata unchanged.
 */
const POPULAR = [
  { icon: Briefcase, name: 'Industrial Solar Services', href: '/services', desc: 'EPC, net metering, O&M / AMC for factories & institutions' },
  { icon: Factory, name: 'Projects', href: '/projects', desc: '28 listed projects, 8.59 MW combined capacity' },
  { icon: Package, name: 'Products & Dealer Supply', href: '/products', desc: 'Panels, inverters, structures & accessories' },
  { icon: Home, name: 'Home Solar — AutoSys Indore', href: 'https://www.autosyssolar.com', desc: 'Sister company for home rooftop & PM Surya Ghar subsidy' },
];

export default function NotFound() {
  return (
    <main className="bg-[#f7f9fc]">
      <section className="relative overflow-hidden bg-slate-900">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://cdn.sanity.io/images/qwykrhsh/production/6ee99f328f23901ef629634c9ebb2948971d1bb4-1600x900.webp"
          alt="Rooftop solar panels on an industrial factory building"
          className="absolute inset-0 h-full w-full object-cover"
          loading="eager"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/60 to-slate-900/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[13px] font-bold uppercase tracking-[0.16em] text-amber-300 ring-1 ring-white/20 backdrop-blur-sm">
            404 · Page not found
          </p>
          <h1 className="max-w-3xl text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
            This page may have <span className="text-amber-300">moved.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-slate-200 sm:mt-5 sm:text-lg">
            Explore our industrial and commercial solar services below, or contact the team on 8818880540.
            Looking for home rooftop solar? Visit our sister company AutoSys Indore at autosyssolar.com.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href="https://wa.me/918818880540"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp 8818880540
            </a>
            <a
              href="tel:+918818880540"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              <Phone className="h-4 w-4" /> Call 8818880540
            </a>
            <Link
              href="/contact"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Contact Autosys Sunergy <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <p className="mb-3 text-[13px] font-bold uppercase tracking-[0.18em] text-blue-600">Popular pages</p>
        <h2 className="text-[28px] font-black leading-tight tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
          Start from here instead
        </h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {POPULAR.map((p) => (
            <Link
              key={p.name}
              href={p.href}
              className="group flex min-h-[44px] flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-300 hover:shadow-md"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <p.icon className="h-5 w-5" />
              </span>
              <span className="mt-4 text-[17px] font-black leading-snug tracking-tight text-slate-900">{p.name}</span>
              <span className="mt-2 flex-1 text-[15px] leading-relaxed text-slate-600">{p.desc}</span>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700">
                Open page <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
        <p className="mt-8 text-[15px] leading-relaxed text-slate-600">
          Autosys Sunergy · A-1/C, Pologround Industrial Area, Indore 452015 ·{' '}
          <Link href="/sitemap" className="inline-flex min-h-[44px] items-center font-semibold text-blue-700 underline underline-offset-4">
            Full sitemap
          </Link>
        </p>
      </section>
    </main>
  );
}
