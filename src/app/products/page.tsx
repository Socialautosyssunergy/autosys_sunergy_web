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
  Phone,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import Header from '@/components/home/Header';
import Footer from '@/components/home/Footer';
import { useTheme } from '@/contexts/ThemeContext';
import { productCategories } from '@/data/products';
import type { Product, ProductCategory } from '@/data/products/types';
import { getProductsWithFallback } from '@/lib/sanityCatalog';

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
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<ProductCategory[]>([]);
  const [brands, setBrands] = useState<string[]>([]);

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
    `shrink-0 rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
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
        className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-green-600 px-3 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-green-700"
      >
        <MessageCircle className="h-4 w-4 shrink-0" />
        {product.dealerCtaText || 'Rate / Stock'}
      </a>
      <Link
        href={`/products/${product.id}`}
        aria-label={`View details of ${product.title}`}
        className={`inline-flex items-center justify-center gap-1 rounded-lg px-3 py-2.5 text-[13px] font-semibold transition-colors ${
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
      <span className="absolute left-3 top-3 rounded-md bg-blue-700 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-white">
        {product.brand}
      </span>
      {product.isFeatured && (
        <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-md bg-amber-400 px-2 py-0.5 text-[11px] font-bold text-amber-950">
          <BadgeCheck className="h-3 w-3" /> Featured
        </span>
      )}
      {(product.imageIsDemo ?? true) && (
        <span className="absolute bottom-2 left-3 rounded bg-black/60 px-1.5 py-0.5 text-[10px] font-medium text-white">
          Demo media
        </span>
      )}
    </>
  );

  const cardBody = (product: Product) => (
    <>
      <p className={`text-[11px] font-semibold uppercase tracking-wider ${muted}`}>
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
          <span key={spec} className={`rounded-md px-2 py-1 text-[11px] font-medium ${chip}`}>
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
        <span className={`text-[11px] ${muted}`}>Stock on enquiry</span>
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
          alt={product.title}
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
          alt={product.title}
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
      <Header isScrolled={isScrolled} nonSticky={true} />

      {/* ---------- Catalogue header ---------- */}
      <section className={isDay ? 'bg-white' : 'bg-slate-900'}>
        <div className="mx-auto max-w-7xl px-4 pb-8 pt-6 sm:px-6 sm:pb-10 sm:pt-10 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className={`flex items-center gap-1 text-[13px] ${muted}`}
          >
            <Link href="/" className="hover:text-blue-700">Home</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-medium">Products</span>
          </nav>

          <div className="mt-4 flex flex-wrap items-end justify-between gap-5">
            <div className="max-w-2xl">
              <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-blue-700">
                Authorised Distributor · Madhya Pradesh
              </p>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Solar Product Catalogue
              </h1>
              <p className={`mt-3 text-[15px] leading-relaxed sm:text-base ${muted}`}>
                Novasys &amp; Avaada panels, Microtek grid-tied inverters and GI
                structure — bulk supply for dealers, installers and EPC companies.
                Price on request: share product, quantity and city, and rate &amp;
                stock are confirmed on your enquiry.
              </p>
            </div>
            <div className="flex flex-col gap-2.5 sm:flex-row">
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-green-700"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp Rate / Stock
              </a>
              <Link
                href="/contact"
                className={`inline-flex items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold transition-colors ${
                  isDay
                    ? 'border border-slate-300 hover:border-blue-600 hover:text-blue-700'
                    : 'border border-slate-700 hover:border-blue-400 hover:text-blue-300'
                }`}
              >
                Bulk / Dealer Enquiry
              </Link>
            </div>
          </div>

          <dl
            className={`mt-7 flex flex-wrap gap-x-8 gap-y-2 border-t pt-5 text-sm ${
              isDay ? 'border-slate-100' : 'border-slate-800'
            }`}
          >
            {[
              [`${products.length || '—'}`, 'product lines'],
              [`${brands.length || '—'}`, 'authorised brands'],
              [`${categories.length || '—'}`, 'categories'],
              ['On request', 'pricing'],
            ].map(([value, label]) => (
              <div key={label} className="flex items-baseline gap-1.5">
                <dt className="sr-only">{label}</dt>
                <dd className="text-base font-bold">{value}</dd>
                <dd className={muted}>{label}</dd>
              </div>
            ))}
          </dl>
        </div>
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
                className={`w-full rounded-lg border py-2.5 pl-9 pr-8 text-sm outline-none transition-colors focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 ${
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
                  className={`absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-0.5 ${muted}`}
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
                className={`appearance-none rounded-lg border py-2.5 pl-8 pr-3 text-sm font-medium outline-none focus:border-blue-600 ${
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
              className={`ml-auto hidden shrink-0 overflow-hidden rounded-lg border sm:flex ${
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
                  className={`p-2.5 transition-colors ${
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
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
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
              className="shrink-0 text-sm font-semibold text-blue-700 hover:underline"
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
                className="rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
              >
                Clear filters
              </button>
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-green-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-700"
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
          Trading / bulk supply only. Need a home or commercial rooftop
          installation? See our{' '}
          <Link href="/services" className="font-semibold text-blue-700 hover:underline">
            Services
          </Link>{' '}
          or{' '}
          <Link href="/contact" className="font-semibold text-blue-700 hover:underline">
            contact us
          </Link>
          .
        </p>
      </main>

      {/* ---------- Who / how / FAQ ---------- */}
      <section className={isDay ? 'bg-white' : 'bg-slate-900'}>
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            Who This Supply Is For
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3 sm:gap-5">
            {[
              [
                'Solar Dealers',
                'Stock Novasys and Avaada panels, Microtek inverters and GI structure for your counter and project customers. Rate and stock are confirmed against your quantity and city.',
              ],
              [
                'Installers',
                'Source panels, inverters and structure for your ongoing rooftop and ground-mount jobs without holding every line yourself. Share the requirement, get rate and stock confirmed.',
              ],
              [
                'EPC Companies',
                'Bulk material supply for commercial and industrial projects. Share the bill of quantities and delivery city so availability can be checked before you commit.',
              ],
            ].map(([title, text]) => (
              <div
                key={title}
                className={`rounded-2xl border p-5 sm:p-6 ${
                  isDay ? 'border-slate-200' : 'border-slate-800'
                }`}
              >
                <h3 className="font-semibold">{title}</h3>
                <p className={`mt-2 text-sm leading-relaxed ${muted}`}>{text}</p>
              </div>
            ))}
          </div>

          <h2 className="mt-12 text-2xl font-extrabold tracking-tight sm:text-3xl">
            How Ordering Works
          </h2>
          <p className={`mt-2 text-[15px] ${muted}`}>
            Price on request — no published rate list, every quote is against a
            real requirement.
          </p>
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
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-700 text-sm font-bold text-white">
                  {index + 1}
                </span>
                <h3 className="mt-3 font-semibold">{title}</h3>
                <p className={`mt-2 text-sm leading-relaxed ${muted}`}>{text}</p>
              </li>
            ))}
          </ol>

          <div className="mx-auto mt-12 max-w-3xl">
            <h2 className="text-center text-2xl font-extrabold tracking-tight sm:text-3xl">
              Dealer Enquiry FAQs
            </h2>
            <div className="mt-6 space-y-3">
              {[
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
                  'This page is only for trading / bulk supply. For installation, see our Services page or contact us and the requirement will be routed correctly.',
                ],
              ].map(([question, answer]) => (
                <details
                  key={question}
                  className={`group rounded-xl border px-5 py-4 ${
                    isDay ? 'border-slate-200' : 'border-slate-800'
                  }`}
                >
                  <summary className="cursor-pointer list-none font-semibold marker:hidden">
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
      <section className="bg-blue-800">
        <div className="mx-auto max-w-4xl px-4 py-12 text-center sm:px-6 sm:py-16">
          <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
            Need a Bulk Rate?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[15px] text-blue-100">
            Send the product, quantity and city — rate and stock are confirmed on
            your enquiry. Call or WhatsApp +91 88188 80540.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-blue-800 transition-colors hover:bg-blue-50"
            >
              <Phone className="h-4 w-4" /> WhatsApp Rate / Stock
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg border border-white/70 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-blue-800"
            >
              Bulk / Dealer Enquiry
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center rounded-lg border border-white/40 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-blue-800"
            >
              Installation Services
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
