'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useParams, notFound } from 'next/navigation';
import {
  BadgeCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  FileText,
  MessageCircle,
  Package,
  ShieldCheck,
} from 'lucide-react';
import Header from '@/components/home/Header';
import Footer from '@/components/home/Footer';
import { useTheme } from '@/contexts/ThemeContext';
import type { Product } from '@/data/products/types';
import { getProductDetailWithFallback, getStaticProductDetail, getYouTubeEmbedUrl } from '@/lib/sanityCatalog';
import {
  CallButton, CtaBand, OutlineLink, WhatsAppButton,
} from '@/components/pages/design';

/**
 * Product detail — authorised-distributor trading supply.
 *
 * Mobile-first: swipe gallery, scannable spec chips, price on request with
 * rate & stock confirmed on enquiry, and a sticky WhatsApp / enquiry bar on
 * mobile. Catalogue, detail and enquiry all stay on this site (no brand
 * redirect); the official source appears only as a small credit link.
 * Nothing is invented: no ratings, stock levels or prices beyond the data.
 */

const CATEGORY_LABELS: Record<string, string> = {
  'solar-panels': 'Solar Panels',
  inverters: 'Inverters',
  mounting: 'GI Structure',
  batteries: 'Batteries',
  accessories: 'Accessories',
  monitoring: 'Monitoring',
};

/** Dealer / bulk rate-and-stock enquiry on WhatsApp (prefilled). */
const whatsappHref = (productTitle: string) =>
  `https://wa.me/918818880540?text=${encodeURIComponent(
    `Hello Autosys Sunergy, I want a bulk/dealer rate and stock quote.\nProduct: ${productTitle}\nQuantity: \nCity: \nI am a: Dealer / Installer / EPC company`
  )}`;

const PLACEHOLDER_RE =
  /^(confirm(ed)? on enquiry|to be (confirmed|uploaded|added|announced)|tbd|n\/?a|placeholder|lorem ipsum.*|—|-)$/i;

/** True only for present, non-placeholder text. */
function isRealText(value?: string | null): value is string {
  return !!value && value.trim().length > 0 && !PLACEHOLDER_RE.test(value.trim());
}

function uniqueReal(values?: (string | undefined | null)[]): string[] {
  const seen = new Set<string>();
  return (values ?? []).filter((value): value is string => {
    if (!isRealText(value)) return false;
    const key = value.trim().toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export default function ProductDetailPage() {
  const params = useParams();
  const { isDay } = useTheme();
  const productId = params?.id as string | undefined;
  // Initial render from the static catalogue so server HTML carries the
  // full content (SEO/AEO); Sanity refresh below still wins after mount.
  const [initialDetail] = useState(() =>
    productId ? getStaticProductDetail(productId) : null,
  );
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLoading, setIsLoading] = useState(!initialDetail);
  const [product, setProduct] = useState<Product | null>(
    initialDetail?.product ?? null,
  );
  const [relatedProducts, setRelatedProducts] = useState<Product[]>(
    initialDetail?.related ?? [],
  );
  const [activeImage, setActiveImage] = useState(0);
  const galleryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!productId) {
      notFound();
      return;
    }
    let cancelled = false;
    (async () => {
      let detail: Awaited<ReturnType<typeof getProductDetailWithFallback>> = null;
      try {
        // Sanity first, static catalogue as fallback (see sanityCatalog.ts).
        detail = await getProductDetailWithFallback(productId);
      } catch (error) {
        console.error('Error fetching product:', error);
      }
      if (cancelled) return;
      if (!detail) {
        notFound();
        return;
      }
      setProduct(detail.product);
      setRelatedProducts(detail.related);
      setActiveImage(0);
      setIsLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [productId]);

  /* ---- theme helpers (matched to the catalogue page) ---- */
  const page = isDay ? 'bg-slate-50 text-slate-900' : 'bg-slate-950 text-slate-100';
  const muted = isDay ? 'text-slate-600' : 'text-slate-400';
  const card = isDay
    ? 'bg-white border-slate-200 shadow-[0_1px_2px_rgba(15,23,42,0.05)]'
    : 'bg-slate-900 border-slate-800';
  const cardHover = isDay
    ? 'hover:shadow-[0_12px_32px_-12px_rgba(15,23,42,0.22)] hover:border-blue-300'
    : 'hover:border-blue-500/60 hover:shadow-[0_12px_32px_-12px_rgba(59,130,246,0.35)]';
  const imageWell = isDay
    ? 'bg-gradient-to-b from-slate-50 to-slate-100'
    : 'bg-gradient-to-b from-slate-800/80 to-slate-900';
  const chip = isDay ? 'bg-slate-100 text-slate-700' : 'bg-slate-800 text-slate-300';
  const divider = isDay ? 'border-slate-100' : 'border-slate-800';
  const outlineButton = isDay
    ? 'border border-slate-300 text-slate-800 hover:border-blue-600 hover:text-blue-700'
    : 'border border-slate-700 text-slate-100 hover:border-blue-400 hover:text-blue-300';

  if (isLoading || !product) {
    return (
      <div className={`min-h-screen overflow-x-clip transition-colors duration-300 ${page}`}>
        <Header isScrolled={isScrolled} nonSticky={true} />
        <main
          aria-busy="true"
          className="mx-auto w-full max-w-7xl px-4 pb-16 pt-5 sm:px-6 sm:pt-8 lg:px-8"
        >
          <span className="sr-only">Loading product details…</span>
          <div aria-hidden className="animate-pulse">
            <div className={`h-4 w-56 max-w-full rounded ${chip}`} />
            <div className="mt-5 grid gap-8 lg:grid-cols-2 lg:gap-12">
              <div className={`aspect-[4/3] rounded-2xl border ${card}`} />
              <div>
                <div className={`h-4 w-32 rounded ${chip}`} />
                <div className={`mt-3 h-9 w-full rounded ${chip}`} />
                <div className={`mt-2 h-9 w-2/3 rounded ${chip}`} />
                <div className={`mt-4 h-4 w-full rounded ${chip}`} />
                <div className={`mt-2 h-4 w-5/6 rounded ${chip}`} />
                <div className="mt-5 flex flex-wrap gap-2">
                  {[0, 1, 2, 3].map((i) => (
                    <div key={i} className={`h-9 w-28 rounded-lg ${chip}`} />
                  ))}
                </div>
                <div className={`mt-6 h-7 w-44 rounded ${chip}`} />
                <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  <div className={`h-12 rounded-lg ${chip}`} />
                  <div className={`h-12 rounded-lg ${chip}`} />
                </div>
              </div>
            </div>
            <div className={`mt-10 h-40 rounded-2xl border ${card}`} />
            <div className={`mt-6 h-64 rounded-2xl border ${card}`} />
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  /* ---- derived, data-faithful content ---- */
  const images = uniqueReal([
    product.image,
    ...(product.images ?? []),
    ...(product.media?.productImages ?? []),
  ]);
  const categoryLabel = CATEGORY_LABELS[product.category] ?? product.category;
  const enquiryHref = `/contact?product=${encodeURIComponent(product.title)}`;
  const whatsApp = whatsappHref(product.title);

  const keySpecs = [
    { label: 'Capacity', value: product.capacity },
    { label: 'Efficiency', value: product.efficiency },
    { label: 'Brand', value: product.brand },
    { label: 'Model', value: product.model },
  ].filter((spec): spec is { label: string; value: string } => isRealText(spec.value));

  const specEntries = Object.entries(product.specifications ?? {}).filter(
    ([key, value]) =>
      isRealText(value) && !/^(pricing|availability|source)$/i.test(key.trim())
  );
  const specKeys = new Set(specEntries.map(([key]) => key.trim().toLowerCase()));
  const features = uniqueReal(product.features).filter((feature) => {
    if (/^(price on request|rate and stock confirmed on enquiry)$/i.test(feature.trim()))
      return false;
    // Sanity maps specs into features as "Label: value" — the specs table
    // already shows those, so don't repeat them as a checklist.
    const label = feature.split(':')[0]?.trim().toLowerCase();
    return !(feature.includes(':') && label && specKeys.has(label));
  });

  const description =
    isRealText(product.description) &&
    product.description.trim() !== product.shortDesc?.trim()
      ? product.description.trim()
      : null;
  const applications = uniqueReal(product.applications);
  const certifications = uniqueReal(product.certifications);
  const warranty =
    isRealText(product.warranty) &&
    !(/confirm on enquiry/i.test(product.warranty) && !/\d/.test(product.warranty))
      ? product.warranty.trim()
      : null;
  const moq = isRealText(product.moq) ? product.moq.trim() : null;
  const leadTime = isRealText(product.leadTime) ? product.leadTime.trim() : null;

  const rawVideo = product.media?.youtubeVideoUrl || product.videoUrl;
  const youtubeEmbed = getYouTubeEmbedUrl(rawVideo);
  const directVideo =
    !youtubeEmbed &&
    rawVideo &&
    /^https?:\/\//i.test(rawVideo) &&
    /\.(mp4|webm|mov)(\?.*)?$/i.test(rawVideo)
      ? rawVideo
      : null;
  const hasVideo = Boolean(youtubeEmbed || directVideo);

  const datasheet = isRealText(product.technicalDocs?.datasheet)
    ? product.technicalDocs.datasheet
    : null;
  const additionalDocs = (product.technicalDocs?.additionalDocs ?? []).filter(
    (doc) => isRealText(doc?.title) && /^https?:\/\//i.test(doc?.url ?? '')
  );
  const hasAside = applications.length > 0 || certifications.length > 0 || Boolean(warranty);

  const goToImage = (index: number) => {
    const el = galleryRef.current;
    if (!el) return;
    el.scrollTo({ left: index * el.clientWidth, behavior: 'smooth' });
  };
  const onGalleryScroll = () => {
    const el = galleryRef.current;
    if (!el || el.clientWidth === 0) return;
    setActiveImage(
      Math.min(images.length - 1, Math.max(0, Math.round(el.scrollLeft / el.clientWidth)))
    );
  };

  const badges = (item: Product) => (
    <>
      {isRealText(item.brand) && (
        <span className="absolute left-3 top-3 max-w-[calc(100%-1.5rem)] truncate rounded-full bg-blue-700 px-2.5 py-1 text-[13px] font-bold uppercase tracking-wide text-white">
          {item.brand}
        </span>
      )}
      {item.isFeatured && (
        <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-amber-400 px-2.5 py-1 text-[13px] font-bold text-amber-950">
          <BadgeCheck className="h-3 w-3" /> Featured
        </span>
      )}
      {(item.imageIsDemo ?? true) && (
        <span className="absolute bottom-2 left-3 rounded-full bg-black/60 px-2.5 py-1 text-[13px] font-medium uppercase tracking-wide text-white">
          Demo media
        </span>
      )}
    </>
  );

  const enquiryButtons = (stacked = false) => (
    <div className={`grid gap-2.5 ${stacked ? '' : 'sm:grid-cols-2'}`}>
      <a
        href={whatsApp}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-green-700"
      >
        <MessageCircle className="h-4 w-4 shrink-0" />
        {product.dealerCtaText || 'Rate & Stock on WhatsApp'}
      </a>
      <Link
        href={enquiryHref}
        className={`inline-flex min-h-[48px] items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold transition-colors ${outlineButton}`}
      >
        Send Enquiry Form
      </Link>
    </div>
  );

  const sectionCard = (title: string, children: React.ReactNode) => (
    <section className={`rounded-2xl border p-5 sm:p-6 ${card}`}>
      <h2 className="text-xl font-black tracking-tight sm:text-2xl">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );

  return (
    <div className={`min-h-screen overflow-x-clip transition-colors duration-300 ${page}`}>
      <Header isScrolled={isScrolled} nonSticky={true} />

      <main className="mx-auto w-full max-w-7xl px-4 pb-14 pt-5 sm:px-6 sm:pt-8 lg:px-8">
        {/* ---------- Breadcrumb ---------- */}
        <nav
          aria-label="Breadcrumb"
          className={`flex min-w-0 items-center gap-1 text-[13px] ${muted}`}
        >
          <Link href="/" className="inline-flex min-h-[44px] shrink-0 items-center transition-colors hover:text-blue-700">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden />
          <Link href="/products" className="inline-flex min-h-[44px] shrink-0 items-center transition-colors hover:text-blue-700">
            Products
          </Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden />
          <span aria-current="page" className="min-w-0 truncate font-medium">
            {product.title}
          </span>
        </nav>

        {/* ---------- Gallery + summary ---------- */}
        <div className="mt-5 grid gap-7 lg:mt-7 lg:grid-cols-2 lg:gap-12">
          <div className="min-w-0 lg:sticky lg:top-6 lg:self-start">
            <div
              className={`relative overflow-hidden rounded-2xl border ${card} ${imageWell}`}
            >
              {images.length > 0 ? (
                <div
                  key={product.id}
                  ref={galleryRef}
                  onScroll={onGalleryScroll}
                  role="region"
                  aria-label={`${product.title} images`}
                  className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                  {images.map((src, index) => (
                    <div key={src} className="aspect-[4/3] w-full shrink-0 snap-center">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={src}
                        alt={
                          images.length > 1
                            ? `${product.title} — image ${index + 1} of ${images.length}`
                            : product.title
                        }
                        loading={index === 0 ? 'eager' : 'lazy'}
                        fetchPriority={index === 0 ? 'high' : 'auto'}
                        decoding="async"
                        className="h-full w-full object-contain p-5 sm:p-8"
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 p-6 text-center">
                  <Package className={`h-10 w-10 ${muted}`} aria-hidden />
                  <p className={`text-sm ${muted}`}>Product image on enquiry</p>
                </div>
              )}
              {badges(product)}
              {images.length > 1 && (
                <>
                  <span className="absolute bottom-2 right-3 rounded-full bg-black/60 px-2.5 py-1 text-[13px] font-medium text-white">
                    {activeImage + 1} / {images.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => goToImage(activeImage - 1)}
                    disabled={activeImage === 0}
                    aria-label="Previous image"
                    className="absolute left-2 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow transition-opacity hover:bg-white disabled:opacity-0 md:flex"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => goToImage(activeImage + 1)}
                    disabled={activeImage === images.length - 1}
                    aria-label="Next image"
                    className="absolute right-2 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow transition-opacity hover:bg-white disabled:opacity-0 md:flex"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {images.length > 1 && (
              <>
                {/* Dots — swipe indicator, all sizes */}
                <div className="mt-1 flex items-center justify-center">
                  {images.map((src, index) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => goToImage(index)}
                      aria-label={`Show image ${index + 1}`}
                      aria-current={index === activeImage}
                      className="flex min-h-[44px] min-w-[44px] items-center justify-center px-1.5"
                    >
                      <span
                        className={`h-2 rounded-full transition-all ${
                          index === activeImage
                            ? 'w-6 bg-blue-700'
                            : isDay
                              ? 'w-2 bg-slate-300'
                              : 'w-2 bg-slate-700'
                        }`}
                      />
                    </button>
                  ))}
                </div>
                {/* Thumbnails — desktop */}
                <div className="mt-1 hidden gap-2.5 md:flex">
                  {images.map((src, index) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => goToImage(index)}
                      aria-label={`Show image ${index + 1}`}
                      aria-pressed={index === activeImage}
                      className={`h-16 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition-colors ${imageWell} ${
                        index === activeImage
                          ? 'border-blue-600'
                          : isDay
                            ? 'border-slate-200 hover:border-blue-300'
                            : 'border-slate-800 hover:border-blue-500/60'
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={src} alt="" loading="lazy" decoding="async" className="h-full w-full object-contain p-1.5" />
                    </button>
                  ))}
                </div>
              </>
            )}

            {isRealText(product.imageCredit) && (
              <p className={`mt-2.5 text-[13px] leading-relaxed ${muted}`}>
                {product.imageCredit}
              </p>
            )}
          </div>

          {/* Summary */}
          <div className="min-w-0">
            <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-blue-700">
              {categoryLabel}
              {isRealText(product.brand) ? ` · ${product.brand}` : ''}
            </p>
            <h1 className="mt-2 break-words text-[32px] font-black leading-[1.08] tracking-tight sm:text-4xl lg:text-[44px]">
              {product.title}
            </h1>
            {isRealText(product.shortDesc) && (
              <p className={`mt-3 text-[15px] leading-relaxed sm:text-base ${muted}`}>
                {product.shortDesc}
              </p>
            )}

            {keySpecs.length > 0 && (
              <dl className="mt-5 flex flex-wrap gap-2">
                {keySpecs.map((spec) => (
                  <div
                    key={spec.label}
                    className={`rounded-xl px-3.5 py-2.5 ${chip}`}
                  >
                    <dt className={`text-[13px] font-bold uppercase tracking-wider ${muted}`}>
                      {spec.label}
                    </dt>
                    <dd className="break-words text-sm font-semibold leading-snug">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}

            <div className={`mt-6 border-t pt-5 ${divider}`}>
              <p
                className={`break-words text-2xl font-extrabold tracking-tight ${
                  isDay ? 'text-blue-700' : 'text-blue-400'
                }`}
              >
                {isRealText(product.price) ? product.price : 'Price on request'}
              </p>
              <p className={`mt-1.5 text-sm leading-relaxed ${muted}`}>
                Stock on enquiry — rate &amp; stock are confirmed against your
                quantity and city. Share both on WhatsApp or the enquiry form.
              </p>
              {(moq || leadTime) && (
                <dl className={`mt-3 space-y-1 text-sm ${muted}`}>
                  {moq && (
                    <div className="flex flex-wrap gap-x-2">
                      <dt className="font-semibold">Minimum order:</dt>
                      <dd className="break-words">{moq}</dd>
                    </div>
                  )}
                  {leadTime && (
                    <div className="flex flex-wrap gap-x-2">
                      <dt className="font-semibold">Lead time:</dt>
                      <dd className="break-words">{leadTime}</dd>
                    </div>
                  )}
                </dl>
              )}
              <div className="mt-5">{enquiryButtons()}</div>
              <p className={`mt-3 text-[13px] leading-relaxed ${muted}`}>
                For dealers, installers and EPC companies — bulk / dealer supply
                from Autosys Sunergy.
              </p>
            </div>
          </div>
        </div>

        {/* ---------- Detail sections ---------- */}
        <div
          className={`mt-10 grid items-start gap-5 sm:mt-12 sm:gap-6 ${
            hasAside ? 'lg:grid-cols-[minmax(0,1fr)_340px]' : ''
          }`}
        >
          <div className="grid min-w-0 gap-5 sm:gap-6">
            {features.length > 0 &&
              sectionCard(
                'Key Features',
                <ul className="grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                  {features.map((feature) => (
                    <li key={feature} className="flex min-w-0 items-start gap-2.5 text-sm leading-relaxed">
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-600/10 ${
                          isDay ? 'text-green-700' : 'text-green-400'
                        }`}
                      >
                        <Check className="h-3.5 w-3.5" aria-hidden />
                      </span>
                      <span className="min-w-0 break-words">{feature}</span>
                    </li>
                  ))}
                </ul>
              )}

            {description &&
              sectionCard(
                'Description',
                <div className={`space-y-3 text-[15px] leading-relaxed ${muted}`}>
                  {description.split(/\n{2,}/).map((paragraph) => (
                    <p key={paragraph.slice(0, 40)} className="break-words">
                      {paragraph}
                    </p>
                  ))}
                </div>
              )}

            {specEntries.length > 0 &&
              sectionCard(
                'Specifications',
                <dl className={`divide-y ${isDay ? 'divide-slate-100' : 'divide-slate-800'}`}>
                  {specEntries.map(([key, value]) => (
                    <div
                      key={key}
                      className="grid gap-0.5 py-3 first:pt-0 last:pb-0 sm:grid-cols-[200px_minmax(0,1fr)] sm:gap-4"
                    >
                      <dt
                        className={`break-words text-[13px] font-bold uppercase tracking-wider sm:pt-0.5 sm:text-[13px] ${muted}`}
                      >
                        {key}
                      </dt>
                      <dd className="min-w-0 break-words text-sm font-medium leading-relaxed [overflow-wrap:anywhere]">
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}

            {hasVideo &&
              sectionCard(
                isRealText(product.media?.videoTitle)
                  ? product.media.videoTitle
                  : 'Product Video',
                <>
                  <div className="aspect-video w-full overflow-hidden rounded-xl bg-black">
                    {youtubeEmbed ? (
                      <iframe
                        src={youtubeEmbed}
                        title={product.media?.videoTitle || `${product.title} video`}
                        loading="lazy"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="h-full w-full border-0"
                      />
                    ) : (
                      <video
                        src={directVideo ?? undefined}
                        controls
                        playsInline
                        preload="metadata"
                        className="h-full w-full"
                      />
                    )}
                  </div>
                  {isRealText(product.media?.videoDescription) && (
                    <p className={`mt-3 text-sm leading-relaxed ${muted}`}>
                      {product.media.videoDescription}
                    </p>
                  )}
                </>
              )}

            {(isRealText(product.sourceCredit) || datasheet || additionalDocs.length > 0) && (
              <p className={`flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[13px] leading-relaxed ${muted}`}>
                <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden />
                {isRealText(product.sourceCredit) && <span>{product.sourceCredit}</span>}
                {datasheet && (
                  <a
                    href={datasheet}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium underline decoration-dotted underline-offset-2 transition-colors hover:text-blue-700"
                  >
                    Official datasheet
                  </a>
                )}
                {additionalDocs.map((doc) => (
                  <a
                    key={doc.url}
                    href={doc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium underline decoration-dotted underline-offset-2 transition-colors hover:text-blue-700"
                  >
                    {doc.title}
                  </a>
                ))}
              </p>
            )}
          </div>

          {hasAside && (
            <aside className="grid min-w-0 gap-5 sm:gap-6 lg:sticky lg:top-6">
              {applications.length > 0 &&
                sectionCard(
                  'Applications',
                  <ul className="flex flex-wrap gap-2">
                    {applications.map((application) => (
                      <li
                        key={application}
                        className={`max-w-full break-words rounded-full px-3.5 py-2 text-[13px] font-semibold ${chip}`}
                      >
                        {application}
                      </li>
                    ))}
                  </ul>
                )}
              {certifications.length > 0 &&
                sectionCard(
                  'Certifications',
                  <ul className="space-y-2.5">
                    {certifications.map((certification) => (
                      <li
                        key={certification}
                        className="flex min-w-0 items-start gap-2.5 text-sm font-medium leading-relaxed"
                      >
                        <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" aria-hidden />
                        <span className="min-w-0 break-words">{certification}</span>
                      </li>
                    ))}
                  </ul>
                )}
              {warranty &&
                sectionCard(
                  'Warranty',
                  <p className="flex min-w-0 items-start gap-2.5 text-sm font-medium leading-relaxed">
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" aria-hidden />
                    <span className="min-w-0 break-words">{warranty}</span>
                  </p>
                )}
              <section className={`hidden rounded-2xl border p-5 sm:p-6 lg:block ${card}`}>
                <h2 className="text-xl font-black tracking-tight">Bulk / Dealer Enquiry</h2>
                <p className={`mt-2 text-sm leading-relaxed ${muted}`}>
                  Price on request. Share quantity and city — rate &amp; stock are
                  confirmed on your enquiry.
                </p>
                <div className="mt-4">{enquiryButtons(true)}</div>
              </section>
            </aside>
          )}
        </div>

        {/* ---------- Related products ---------- */}
        {relatedProducts.length > 0 && (
          <section className="mt-12 sm:mt-14" aria-label="Related products">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h2 className="text-[28px] font-black leading-tight tracking-tight sm:text-3xl">
                Related Products
              </h2>
              <Link
                href="/products"
                className="inline-flex min-h-[44px] items-center gap-1 text-sm font-bold text-blue-700 transition-colors hover:text-blue-800"
              >
                View catalogue
                <ChevronRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
            <div className="-mx-4 mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-6 sm:px-6 md:mx-0 md:grid md:snap-none md:grid-cols-2 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-4">
              {relatedProducts.map((related) => (
                <article
                  key={related.id}
                  className={`group flex w-[72vw] max-w-[280px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border transition-all duration-200 hover:-translate-y-0.5 md:w-auto md:max-w-none ${card} ${cardHover}`}
                >
                  <Link
                    href={`/products/${related.id}`}
                    aria-label={related.title}
                    className={`relative block aspect-[4/3] overflow-hidden ${imageWell}`}
                  >
                    {isRealText(related.image) ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={related.image}
                        alt={related.title}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-contain p-5 transition-transform duration-300 group-hover:scale-[1.04]"
                      />
                    ) : (
                      <span className="flex h-full w-full items-center justify-center">
                        <Package className={`h-8 w-8 ${muted}`} aria-hidden />
                      </span>
                    )}
                    {badges(related)}
                  </Link>
                  <div className="flex flex-1 flex-col p-4">
                    <p className={`truncate text-[13px] font-semibold uppercase tracking-wider ${muted}`}>
                      {CATEGORY_LABELS[related.category] ?? related.category}
                      {isRealText(related.model) ? ` · ${related.model}` : ''}
                    </p>
                    <h3 className="mt-1 line-clamp-2 min-h-[2.5rem] break-words text-[15px] font-semibold leading-snug">
                      <Link href={`/products/${related.id}`} className="transition-colors hover:text-blue-700">
                        {related.title}
                      </Link>
                    </h3>
                    <div
                      className={`mt-auto flex items-baseline justify-between gap-2 border-t pt-3 ${divider}`}
                    >
                      <span
                        className={`text-[15px] font-bold ${isDay ? 'text-blue-700' : 'text-blue-400'}`}
                      >
                        {isRealText(related.price) ? related.price : 'Price on request'}
                      </span>
                      <span className={`shrink-0 text-[13px] ${muted}`}>Stock on enquiry</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* ---------- How enquiry works + CTA ---------- */}
        <section className="mt-12 sm:mt-14" aria-label="How enquiry works">
          <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-blue-600">Authorised distributor supply</p>
          <h2 className="mt-2 text-[28px] font-black leading-tight tracking-tight sm:text-3xl">How Your Enquiry Works</h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-3 sm:gap-5">
            {[
              ['Send product & quantity', 'WhatsApp or the enquiry form with this product, your quantity, city, and whether you are a dealer, installer or EPC company.'],
              ['Rate & stock confirmed', 'Autosys Sunergy confirms the current rate and stock position for that quantity and city — price is on request, nothing assumed from this page.'],
              ['Dispatch as confirmed', 'Once the quote is accepted, dispatch is arranged as confirmed with you. Delivery terms for your city are settled on the enquiry itself.'],
            ].map(([title, text], index) => (
              <li key={title} className={`rounded-2xl border p-5 sm:p-6 ${card}`}>
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 text-base font-black text-white">{index + 1}</span>
                <h3 className="mt-3 text-base font-black tracking-tight">{title}</h3>
                <p className={`mt-1.5 text-sm leading-relaxed ${muted}`}>{text}</p>
              </li>
            ))}
          </ol>
        </section>
      </main>
      <div className="pt-2">
        <CtaBand
          title={`Need the ${product.brand ?? ''} rate for your quantity?`.replace('  ', ' ')}
          sub="Price on request. Share quantity and city on WhatsApp — rate and stock are confirmed on your enquiry by Autosys Sunergy, Indore."
          footnote="Autosys Sunergy · A-1/C, Pologround Industrial Area, Indore 452015"
        >
          <WhatsAppButton href={whatsApp} label="WhatsApp Rate / Stock" />
          <CallButton outline />
          <OutlineLink href="/products">View catalogue</OutlineLink>
        </CtaBand>
      </div>

      <Footer />
      {/* Spacer so the sticky mobile bar never covers the footer */}
      <div
        aria-hidden
        className="h-[calc(4.75rem+env(safe-area-inset-bottom))] bg-slate-900 md:hidden"
      />

      {/* ---------- Sticky enquiry bar (mobile only) ---------- */}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 border-t backdrop-blur md:hidden ${
          isDay
            ? 'border-slate-200 bg-white/95'
            : 'border-slate-800 bg-slate-950/95'
        }`}
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        <div className="grid grid-cols-2 gap-2.5 px-4 py-3">
          <a
            href={whatsApp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-green-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-green-700"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden />
            WhatsApp
          </a>
          <Link
            href={enquiryHref}
            className={`inline-flex min-h-[48px] items-center justify-center rounded-xl px-4 text-sm font-semibold transition-colors ${outlineButton} ${
              isDay ? 'bg-white' : 'bg-slate-900'
            }`}
          >
            Enquire
          </Link>
        </div>
      </div>
    </div>
  );
}
