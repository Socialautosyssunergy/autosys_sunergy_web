'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BadgeCheck,
  ChevronRight,
  Grid3X3,
  List,
  MessageCircle,
  Package,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Store,
  Wrench,
  X,
  Factory,
} from 'lucide-react';
import Header from '@/components/home/Header';
import Footer from '@/components/home/Footer';
import { useTheme } from '@/contexts/ThemeContext';
import { allProducts, productCategories } from '@/data/products';
import type { Product, ProductCategory } from '@/data/products/types';
import { getProductsWithFallback } from '@/lib/sanityCatalog';
import {
  CARD, CONTAINER, CallButton, CtaBand, HeroBand, OutlineLink, PAGE_MEDIA,
  SectionHead, WhatsAppButton, pageTheme,
} from '@/components/pages/design';

/**
 * Product catalogue — authorised-distributor trading supply.
 *
 * Catalogue, detail and enquiry all stay on this site (no brand redirect);
 * every enquiry goes to Autosys Sunergy on WhatsApp / the contact form.
 * Price is on request; rate and stock are confirmed against quantity + city.
 */

const whatsappHref = (productTitle?: string) =>
  `https://wa.me/918818880540?text=${encodeURIComponent(
    `Hello Autosys Sunergy, I want a bulk/dealer rate and stock quote.\nProduct: ${
      productTitle ?? 'Novasys / Avaada panels, Microtek inverters, GI structure'
    }\nQuantity: \nCity: \nI am a: Dealer / Installer / EPC company`
  )}`;

const CATEGORY_LABELS: Record<string, string> = {
  'solar-panels': 'Solar Panels',
  inverters: 'Inverters',
  mounting: 'GI Structure',
  batteries: 'Batteries',
  accessories: 'Accessories',
  monitoring: 'Monitoring',
};

// Single source for the visible Dealer Enquiry FAQs and the FAQPage schema
// below, so the structured data can never drift from what visitors read.
// Home rooftop stays with sister company Autosys Indore (autosyssolar.com);
// this page is commercial/industrial trading supply only. Phone 8818880540.
const DEALER_FAQS: [string, string][] = [
  [
    'How is bulk pricing decided?',
    'Pricing is on request and depends on the product, quantity and delivery city. Share those three details on WhatsApp or the contact form and the current rate is confirmed on your enquiry.',
  ],
  [
    'Is stock available right now?',
    'Stock position changes with orders, so it is not published here. Ask on WhatsApp with the product and quantity and availability is confirmed on your enquiry before you commit.',
  ],
  [
    'Which areas do you supply to?',
    'This trading supply is aimed at dealers, installers and EPC companies in Madhya Pradesh. Delivery feasibility and terms for your specific city are confirmed on enquiry.',
  ],
  [
    'I need a rooftop system for my home or business, not bulk material. Where do I go?',
    'This page is only for trading / bulk supply. For a commercial or industrial rooftop system, see our Services page. Home rooftop solar and PM Surya Ghar subsidy enquiries are handled by our sister company Autosys Indore at autosyssolar.com.',
  ],
];

const dealerFaqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: DEALER_FAQS.map(([question, answer]) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
};

type SortKey = 'featured' | 'capacity-desc' | 'capacity-asc' | 'name-asc' | 'name-desc';

/** Numeric capacity for sorting: "5 kW" -> 5000, "720 Wp" -> 720, range -> upper value. */
function capacityWatts(product: Product): number {
  const raw = product.capacity ?? product.specifications?.Capacity ?? '';
  const numbers = raw.match(/[\d.]+/g)?.map(Number) ?? [];
  if (!numbers.length) return 0;
  const value = Math.max(...numbers);
  return /kw/i.test(raw) ? value * 1000 : value;
}

/** Up to three short, scannable spec chips per card. */
function specChips(product: Product): string[] {
  const chips: string[] = [];
  if (product.capacity) chips.push(product.capacity);
  const phase = product.specifications?.Phase;
  if (phase && !/official listing/i.test(phase)) chips.push(phase);
  const tech =
    product.specifications?.Technology ?? product.specifications?.['Cell Type'];
  if (tech) chips.push(tech.length > 34 ? `${tech.slice(0, 34).trim()}…` : tech);
  if (product.efficiency) chips.push(`Eff. ${product.efficiency}`);
  if (product.certifications?.length) chips.push(product.certifications[0]);
  return chips.slice(0, 3);
}

export default function ProductsPage() {
  const { isDay } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  // Seed with the static verified catalogue so the prerendered HTML
  // already contains every product card and internal link for crawlers
  // and AEO engines; the Sanity fetch below still refreshes the list
  // after mount (published Sanity products win, empty/error keeps this).
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState<Product[]>(allProducts);
  const [categories, setCategories] = useState<ProductCategory[]>(
    productCategories.filter((category) => category.totalProducts > 0)
  );
  const [brands, setBrands] = useState<string[]>(
    Array.from(new Set(allProducts.map((p) => p.brand).filter(Boolean))).sort()
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [sortBy, setSortBy] = useState<SortKey>('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        // Published Sanity products win; empty/error falls back to the
        // static verified catalogue. Filters derive from the shown list.
        const { products: all } = await getProductsWithFallback();
        if (cancelled) return;
        setProducts(all);
        setCategories(
          productCategories
            .map((category) => {
              const inCategory = all.filter((p) => p.category === category.id);
              return {
                ...category,
                mainProducts: inCategory.slice(0, 3),
                totalProducts: inCategory.length,
              };
            })
            .filter((category) => category.totalProducts > 0) as ProductCategory[]
        );
        setBrands(
          Array.from(new Set(all.map((p) => p.brand).filter(Boolean))).sort()
        );
      } catch (error) {
        console.error('Error loading product data:', error);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const filtered = products.filter((product) => {
      if (selectedCategory !== 'all' && product.category !== selectedCategory)
        return false;
      if (selectedBrand !== 'all' && product.brand !== selectedBrand) return false;
      if (!query) return true;
      const haystack = [
        product.title,
        product.brand,
        product.model,
        product.capacity,
        product.shortDesc,
        CATEGORY_LABELS[product.category] ?? product.category,
        ...Object.values(product.specifications ?? {}),
        ...(product.features ?? []),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return query.split(/\s+/).every((word) => haystack.includes(word));
    });

    const sorted = [...filtered];
    switch (sortBy) {
      case 'capacity-desc':
        sorted.sort((a, b) => capacityWatts(b) - capacityWatts(a));
        break;
      case 'capacity-asc':
        sorted.sort((a, b) => capacityWatts(a) - capacityWatts(b));
        break;
      case 'name-asc':
        sorted.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'name-desc':
        sorted.sort((a, b) => b.title.localeCompare(a.title));
        break;
      default:
        sorted.sort(
          (a, b) =>
            Number(b.isFeatured ?? false) - Number(a.isFeatured ?? false) ||
            capacityWatts(b) - capacityWatts(a)
        );
    }
    return sorted;
  }, [products, searchQuery, selectedCategory, selectedBrand, sortBy]);

  const hasActiveFilters =
    searchQuery.trim() !== '' || selectedCategory !== 'all' || selectedBrand !== 'all';

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedBrand('all');
  };

  /* ---- theme helpers ---- */
  const page = isDay ? 'bg-slate-50 text-slate-900' : 'bg-slate-950 text-slate-100';
  const muted = isDay ? 'text-slate-600' : 'text-slate-400';
  const card = isDay
    ? 'bg-white border-slate-200 shadow-[0_1px_2px_rgba(15,23,42,0.05)] hover:shadow-[0_12px_32px_-12px_rgba(15,23,42,0.22)] hover:border-blue-300'
    : 'bg-slate-900 border-slate-800 hover:border-blue-500/60 hover:shadow-[0_12px_32px_-12px_rgba(59,130,246,0.35)]';
  const imageWell = isDay
    ? 'bg-gradient-to-b from-slate-50 to-slate-100'
    : 'bg-gradient-to-b from-slate-800/80 to-slate-900';
  const chip = isDay
    ? 'bg-slate-100 text-slate-700'
    : 'bg-slate-800 text-slate-300';
  const pill = (active: boolean) =>
    `inline-flex min-h-[44px] shrink-0 items-center rounded-full px-4 py-2 text-[13px] font-semibold transition-colors ${
      active
        ? 'bg-blue-700 text-white'
        : isDay
          ? 'bg-white text-slate-700 border border-slate-300 hover:border-blue-500 hover:text-blue-700'
          : 'bg-slate-900 text-slate-300 border border-slate-700 hover:border-blue-400 hover:text-blue-300'
    }`;

  const enquiryButtons = (product: Product, compact = false) => (
    <div className={`grid grid-cols-1 gap-2 min-[480px]:grid-cols-[1fr_auto] ${compact ? '' : 'mt-4'}`}>
      <a
        href={product.dealerCtaLink || whatsappHref(product.title)}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-green-600 px-3 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-green-700"
      >
        <MessageCircle className="h-4 w-4 shrink-0" />
        {product.dealerCtaText || 'Rate / Stock'}
      </a>
      <Link
        href={`/products/${product.id}`}
        aria-label={`View details of ${product.title}`}
        className={`inline-flex min-h-[44px] items-center justify-center gap-1 rounded-xl px-3 py-2.5 text-[13px] font-semibold transition-colors ${
          isDay
            ? 'border border-slate-300 text-slate-700 hover:border-blue-600 hover:text-blue-700'
            : 'border border-slate-700 text-slate-200 hover:border-blue-400 hover:text-blue-300'
        }`}
      >
        Details
        <ArrowRight className="h-3.5 w-3.5" />
      </Link>
    </div>
  );

  const badges = (product: Product) => (
    <>
      <span className="absolute left-3 top-3 rounded-full bg-blue-700 px-2.5 py-1 text-[13px] font-bold uppercase tracking-wide text-white">
        {product.brand}
      </span>
      {product.isFeatured && (
        <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-amber-400 px-2.5 py-1 text-[13px] font-bold text-amber-950">
          <BadgeCheck className="h-3 w-3" /> Featured
        </span>
      )}
      {(product.imageIsDemo ?? true) && (
        <span className="absolute bottom-2 left-3 rounded-full bg-black/60 px-2.5 py-1 text-[13px] font-medium text-white">
          Demo media
        </span>
      )}
    </>
  );

  // Demo media must be labelled in alt text too, not only by the visible
  // badge — image search/AEO must not read a demo image as the real product.
  const productImageAlt = (product: Product) =>
    (product.imageIsDemo ?? true) ? `${product.title} (demo media)` : product.title;

  const cardBody = (product: Product) => (
    <>
      <p className={`text-[13px] font-semibold uppercase tracking-wider ${muted}`}>
        {CATEGORY_LABELS[product.category] ?? product.category}
        {product.model ? ` · ${product.model}` : ''}
      </p>
      <h3 className="mt-1 line-clamp-2 min-h-[2.5rem] text-[15px] font-semibold leading-snug">
        <Link href={`/products/${product.id}`} className="hover:text-blue-700">
          {product.title}
        </Link>
      </h3>
      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {specChips(product).map((spec) => (
          <span key={spec} className={`rounded-full px-2.5 py-1 text-[13px] font-semibold ${chip}`}>
            {spec}
          </span>
        ))}
      </div>
      <div
        className={`mt-3.5 flex items-baseline justify-between gap-2 border-t pt-3 ${
          isDay ? 'border-slate-100' : 'border-slate-800'
        }`}
      >
        <span className={`text-[15px] font-bold ${isDay ? 'text-blue-700' : 'text-blue-400'}`}>
          {product.price}
        </span>
        <span className={`text-[13px] ${muted}`}>Stock on enquiry</span>
      </div>
    </>
  );

  const ProductCard = ({ product }: { product: Product }) => (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border transition-all duration-200 hover:-translate-y-0.5 ${card}`}
    >
      <Link
        href={`/products/${product.id}`}
        className={`relative block aspect-[4/3] overflow-hidden ${imageWell}`}
        aria-label={product.title}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image}
          alt={productImageAlt(product)}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain p-5 transition-transform duration-300 group-hover:scale-[1.04] sm:p-6"
        />
        {badges(product)}
      </Link>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        {cardBody(product)}
        <div className="mt-auto">{enquiryButtons(product)}</div>
      </div>
    </article>
  );

  const ProductRow = ({ product }: { product: Product }) => (
    <article
      className={`group flex flex-col overflow-hidden rounded-2xl border transition-all duration-200 sm:flex-row ${card}`}
    >
      <Link
        href={`/products/${product.id}`}
        className={`relative block aspect-[4/3] shrink-0 overflow-hidden sm:aspect-auto sm:w-64 lg:w-72 ${imageWell}`}
        aria-label={product.title}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image}
          alt={productImageAlt(product)}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain p-5 transition-transform duration-300 group-hover:scale-[1.04]"
        />
        {badges(product)}
      </Link>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        {cardBody(product)}
        <p className={`mt-2 line-clamp-2 text-sm ${muted}`}>{product.shortDesc}</p>
        <div className="mt-auto pt-4 sm:max-w-sm">{enquiryButtons(product, true)}</div>
      </div>
    </article>
  );

  return (
    <div className={`min-h-screen transition-colors duration-300 ${page}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dealerFaqJsonLd) }} />
      <Header isScrolled={isScrolled} nonSticky={true} />

      {/* ---------- Hero + category / brand cards + distributor trust ---------- */}
      <HeroBand
        eyebrow="Authorised Distributor · Madhya Pradesh"
        title="Solar Product Catalogue"
        sub="Novasys & Avaada panels, Microtek grid-tied inverters and GI structure — bulk supply for dealers, installers and EPC companies. Price on request: share product, quantity and city, and rate & stock are confirmed on your enquiry."
        image={PAGE_MEDIA.panel}
        imageAlt="Close view of solar panel rows in warm sunlight"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <WhatsAppButton href={whatsappHref()} label="WhatsApp Rate / Stock" />
          <CallButton outline />
          <OutlineLink href="/contact">Bulk / Dealer Enquiry</OutlineLink>
        </div>
      </HeroBand>

      <section className={`${CONTAINER} pt-8 sm:pt-10`}>
        <nav aria-label="Breadcrumb" className={`mb-5 flex items-center gap-1 text-[13px] ${muted}`}>
          <Link href="/" className="inline-flex min-h-[44px] items-center hover:text-blue-700">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-semibold">Products</span>
        </nav>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {[
            [`${products.length || '—'}`, 'Product lines', 'Panels, inverters & structure'],
            [`${brands.length || '—'}`, 'Authorised brands', 'Microtek · Novasys · Avaada'],
            [`${categories.length || '—'}`, 'Categories', 'Tap a card below to filter'],
            ['On request', 'Pricing', 'Rate & stock on enquiry'],
          ].map(([value, label, note]) => (
            <div key={label} className={`${CARD} ${pageTheme(isDay).card} p-5`}>
              <p className={`text-2xl font-black tracking-tight sm:text-3xl ${isDay ? 'text-slate-900' : 'text-white'}`}>{value}</p>
              <p className={`mt-1 text-sm font-semibold ${isDay ? 'text-slate-900' : 'text-white'}`}>{label}</p>
              <p className={`mt-0.5 text-[13px] leading-relaxed ${muted}`}>{note}</p>
            </div>
          ))}
        </div>

        {categories.length > 0 && (
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => {
              const img = category.id === 'inverters' ? PAGE_MEDIA.inverter : category.id === 'mounting' ? PAGE_MEDIA.mounting : PAGE_MEDIA.panel;
              const active = selectedCategory === category.id;
              return (
                <button key={category.id} type="button" aria-pressed={active}
                  onClick={() => { setSelectedCategory(active ? 'all' : category.id); document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth' }); }}
                  className={`group relative overflow-hidden rounded-2xl text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${active ? 'ring-4 ring-blue-600/40' : ''}`}>
                  <img src={img} alt={`${category.label} — Autosys Sunergy, Indore`} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]" />
                  <span className="absolute inset-0 bg-gradient-to-t from-slate-950/88 via-slate-950/35 to-transparent" />
                  <span className="relative flex min-h-[168px] flex-col justify-end p-5">
                    <span className="inline-flex w-fit rounded-full bg-white/15 px-3 py-1 text-[13px] font-bold text-white ring-1 ring-white/25 backdrop-blur-sm">{category.totalProducts} product lines</span>
                    <span className="mt-2 block text-xl font-black tracking-tight text-white">{category.label}</span>
                    <span className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-amber-300">{active ? 'Showing below — tap to clear' : 'Browse category'} <ArrowRight className="h-4 w-4" /></span>
                  </span>
                </button>
              );
            })}
            {/* Distributor trust block fills the row */}
            <div className="relative overflow-hidden rounded-2xl bg-slate-900 p-6 shadow-sm sm:col-span-2 lg:col-span-1">
              <ShieldCheck className="absolute -right-6 -top-6 h-28 w-28 text-blue-500/20" aria-hidden />
              <div className="relative">
                <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-amber-300">Authorised distributor</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {brands.map((brand) => (
                    <button key={brand} type="button" aria-pressed={selectedBrand === brand}
                      onClick={() => { setSelectedBrand(selectedBrand === brand ? 'all' : brand); document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth' }); }}
                      className={`inline-flex min-h-[44px] items-center rounded-full px-4 py-2 text-sm font-bold ring-1 transition ${selectedBrand === brand ? 'bg-blue-600 text-white ring-blue-400' : 'bg-white/10 text-white ring-white/25 hover:bg-white/20'}`}>
                      {brand}
                    </button>
                  ))}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">Catalogue, detail and enquiry stay with Autosys Sunergy, Indore — no brand redirect. Rate and stock are confirmed against your quantity and city.</p>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* ---------- Toolbar: search / filters / sort ---------- */}
      <div
        className={`sticky top-0 z-40 border-y backdrop-blur ${
          isDay
            ? 'border-slate-200 bg-slate-50/95'
            : 'border-slate-800 bg-slate-950/95'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <label className="relative min-w-0 flex-1 sm:max-w-sm">
              <span className="sr-only">Search products</span>
              <Search
                className={`pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 ${muted}`}
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search model, brand, capacity…"
                className={`min-h-[48px] w-full rounded-xl border py-3 pl-9 pr-11 text-sm outline-none transition-colors focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 ${
                  isDay
                    ? 'border-slate-300 bg-white placeholder:text-slate-400'
                    : 'border-slate-700 bg-slate-900 placeholder:text-slate-500'
                }`}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className={`absolute right-1 top-1/2 flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center rounded-full ${muted}`}
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </label>

            <label className="relative shrink-0">
              <span className="sr-only">Sort products</span>
              <SlidersHorizontal
                className={`pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 ${muted}`}
              />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortKey)}
                className={`min-h-[48px] appearance-none rounded-xl border py-3 pl-8 pr-3 text-sm font-medium outline-none focus:border-blue-600 ${
                  isDay
                    ? 'border-slate-300 bg-white'
                    : 'border-slate-700 bg-slate-900'
                }`}
              >
                <option value="featured">Featured</option>
                <option value="capacity-desc">Capacity: High → Low</option>
                <option value="capacity-asc">Capacity: Low → High</option>
                <option value="name-asc">Name A–Z</option>
                <option value="name-desc">Name Z–A</option>
              </select>
            </label>

            <div
              className={`ml-auto hidden shrink-0 overflow-hidden rounded-xl border sm:flex ${
                isDay ? 'border-slate-300' : 'border-slate-700'
              }`}
              role="group"
              aria-label="View mode"
            >
              {(
                [
                  ['grid', Grid3X3, 'Grid view'],
                  ['list', List, 'List view'],
                ] as const
              ).map(([mode, Icon, label]) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setViewMode(mode)}
                  aria-label={label}
                  aria-pressed={viewMode === mode}
                  className={`flex min-h-[48px] min-w-[48px] items-center justify-center p-3 transition-colors ${
                    viewMode === mode
                      ? 'bg-blue-700 text-white'
                      : isDay
                        ? 'bg-white text-slate-500 hover:text-blue-700'
                        : 'bg-slate-900 text-slate-400 hover:text-blue-300'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </button>
              ))}
            </div>
          </div>

          <div className="-mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:flex-wrap sm:px-0">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={pill(selectedCategory === 'all')}
            >
              All Products ({products.length})
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => setSelectedCategory(category.id)}
                className={pill(selectedCategory === category.id)}
              >
                {category.label} ({category.totalProducts})
              </button>
            ))}
            <span
              aria-hidden
              className={`mx-1 hidden w-px shrink-0 sm:block ${
                isDay ? 'bg-slate-300' : 'bg-slate-700'
              }`}
            />
            {brands.map((brand) => (
              <button
                key={brand}
                type="button"
                onClick={() =>
                  setSelectedBrand(selectedBrand === brand ? 'all' : brand)
                }
                aria-pressed={selectedBrand === brand}
                className={pill(selectedBrand === brand)}
              >
                {brand}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ---------- Catalogue grid ---------- */}
      <main id="catalogue" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="mb-4 flex items-center justify-between gap-3">
          <p className={`text-sm ${muted}`} aria-live="polite">
            {loading ? (
              'Loading catalogue…'
            ) : (
              <>
                Showing{' '}
                <strong className={isDay ? 'text-slate-900' : 'text-white'}>
                  {filteredProducts.length}
                </strong>{' '}
                of {products.length} products
                {selectedBrand !== 'all' && <> · {selectedBrand}</>}
                {selectedCategory !== 'all' && (
                  <> · {CATEGORY_LABELS[selectedCategory] ?? selectedCategory}</>
                )}
              </>
            )}
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex min-h-[44px] shrink-0 items-center text-sm font-bold text-blue-700 hover:underline"
            >
              Clear filters
            </button>
          )}
        </div>

        {loading ? (
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className={`animate-pulse overflow-hidden rounded-2xl border ${
                  isDay ? 'border-slate-200 bg-white' : 'border-slate-800 bg-slate-900'
                }`}
              >
                <div className={`aspect-[4/3] ${isDay ? 'bg-slate-100' : 'bg-slate-800'}`} />
                <div className="space-y-2.5 p-4">
                  <div className={`h-3 w-1/3 rounded ${isDay ? 'bg-slate-200' : 'bg-slate-800'}`} />
                  <div className={`h-4 w-full rounded ${isDay ? 'bg-slate-200' : 'bg-slate-800'}`} />
                  <div className={`h-4 w-2/3 rounded ${isDay ? 'bg-slate-200' : 'bg-slate-800'}`} />
                  <div className={`h-10 w-full rounded-lg ${isDay ? 'bg-slate-200' : 'bg-slate-800'}`} />
                </div>
              </div>
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div
            className={`rounded-2xl border border-dashed px-6 py-16 text-center ${
              isDay ? 'border-slate-300 bg-white' : 'border-slate-700 bg-slate-900'
            }`}
          >
            <Package className={`mx-auto h-12 w-12 ${muted}`} />
            <h2 className="mt-4 text-lg font-semibold">No products match your filters</h2>
            <p className={`mx-auto mt-1 max-w-sm text-sm ${muted}`}>
              Try a different model, brand or capacity — or ask us on WhatsApp,
              the full range may not be listed here.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2.5">
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex min-h-[48px] items-center rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800"
              >
                Clear filters
              </button>
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-700"
              >
                Ask on WhatsApp
              </a>
            </div>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredProducts.map((product) => (
              <ProductRow key={product.id} product={product} />
            ))}
          </div>
        )}

        <p className={`mt-6 text-center text-[13px] ${muted}`}>
          Trading / bulk supply only. For a commercial or industrial
          rooftop installation, see our{' '}
          <Link href="/services" className="font-semibold text-blue-700 hover:underline">
            Services
          </Link>
          . Home rooftop solar is handled by our sister company{' '}
          <a
            href="https://www.autosyssolar.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-blue-700 hover:underline"
          >
            Autosys Indore (autosyssolar.com)
          </a>
          .
        </p>
      </main>

      {/* ---------- Who / how / FAQ ---------- */}
      <section className={isDay ? 'bg-white' : 'bg-slate-900'}>
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <SectionHead eyebrow="Who we supply" title="Who This Supply Is For" theme={pageTheme(isDay)} />
          <div className="mt-6 grid gap-4 sm:grid-cols-3 sm:gap-5">
            {([
              [
                Store,
                'Solar Dealers',
                'Stock Novasys and Avaada panels, Microtek inverters and GI structure for your counter and project customers. Rate and stock are confirmed against your quantity and city.',
              ],
              [
                Wrench,
                'Installers',
                'Source panels, inverters and structure for your ongoing rooftop and ground-mount jobs without holding every line yourself. Share the requirement, get rate and stock confirmed.',
              ],
              [
                Factory,
                'EPC Companies',
                'Bulk material supply for commercial and industrial projects. Share the bill of quantities and delivery city so availability can be checked before you commit.',
              ],
            ] as [React.ElementType, string, string][]).map(([Icon, title, text]) => (
              <div
                key={title}
                className={`rounded-2xl border p-5 sm:p-6 ${
                  isDay ? 'border-slate-200' : 'border-slate-800'
                }`}
              >
                <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${pageTheme(isDay).iconChip}`}><Icon className="h-5 w-5" /></span>
                <h3 className="mt-3 text-base font-black tracking-tight">{title}</h3>
                <p className={`mt-1.5 text-sm leading-relaxed ${muted}`}>{text}</p>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <SectionHead eyebrow="How to enquire" title="How Ordering Works" sub="Price on request — no published rate list, every quote is against a real requirement." theme={pageTheme(isDay)} />
          </div>
          <ol className="mt-6 grid gap-4 sm:grid-cols-3 sm:gap-5">
            {[
              [
                'Send Your Enquiry',
                'WhatsApp or use the contact form with the product, quantity, your city, and whether you are a dealer, installer or EPC company.',
              ],
              [
                'Rate & Stock Confirmed',
                'We confirm the current rate and stock position for that quantity and city on your enquiry — nothing is assumed from this page.',
              ],
              [
                'Dispatch',
                'Once the quote is accepted, dispatch is arranged as confirmed with you. Delivery terms for your city are confirmed on the enquiry itself.',
              ],
            ].map(([title, text], index) => (
              <li
                key={title}
                className={`rounded-2xl border p-5 sm:p-6 ${
                  isDay ? 'border-slate-200' : 'border-slate-800'
                }`}
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 text-base font-black text-white">
                  {index + 1}
                </span>
                <h3 className="mt-3 text-base font-black tracking-tight">{title}</h3>
                <p className={`mt-1.5 text-sm leading-relaxed ${muted}`}>{text}</p>
              </li>
            ))}
          </ol>

          <div className="mx-auto mt-12 max-w-3xl">
            <h2 className="text-center text-[28px] font-black leading-tight tracking-tight sm:text-3xl lg:text-4xl">
              Dealer Enquiry FAQs
            </h2>
            <div className="mt-6 space-y-3">
              {DEALER_FAQS.map(([question, answer]) => (
                <details
                  key={question}
                  className={`group rounded-2xl border px-5 py-3 ${
                    isDay ? 'border-slate-200' : 'border-slate-800'
                  }`}
                >
                  <summary className="flex min-h-[44px] cursor-pointer list-none items-center font-bold marker:hidden">
                    {question}
                  </summary>
                  <p className={`mt-2 text-sm leading-relaxed ${muted}`}>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <div className="pt-10 sm:pt-14">
        <CtaBand
          title="Need a Bulk Rate?"
          sub="Send the product, quantity and city — rate and stock are confirmed on your enquiry. Autosys Sunergy, A-1/C Pologround Industrial Area, Indore 452015."
        >
          <WhatsAppButton href={whatsappHref()} label="WhatsApp Rate / Stock" />
          <CallButton outline />
          <OutlineLink href="/contact">Bulk / Dealer Enquiry</OutlineLink>
          <OutlineLink href="/services">Installation Services</OutlineLink>
        </CtaBand>
      </div>

      <Footer />
    </div>
  );
}
