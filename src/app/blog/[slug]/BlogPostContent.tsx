'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowRight, CalendarDays, Check, ChevronRight, Clock, Factory, Link2,
  Package, Share2, Tag, Wrench,
} from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import Header from '@/components/home/Header';
import Footer from '@/components/home/Footer';
import { BlogPost, ContentChild } from '@/types/blog';
import { urlFor } from '@/lib/sanity';
import RichText from '@/components/blog/RichText';
import {
  BODY, CARD, CONTAINER, CallButton, CtaBand, OutlineLink, PAGE_MEDIA, SECTION,
  SectionHead, WhatsAppButton, pageTheme,
} from '@/components/pages/design';

/**
 * Blog post (redesign batch 3, 2027-01-01). Presentation only — article
 * content, metadata and schema are unchanged. Key-points box uses the
 * article's own excerpt and tags; nothing is summarised beyond the text.
 */
const RELATED_SERVICES = [
  { icon: Factory, title: 'Industrial rooftop EPC', desc: 'Plant sized from your bill, load and roof — proposal with payback maths.', href: '/services/industrial-ongrid-rooftop', label: 'Industrial services' },
  { icon: Wrench, title: 'O&M / AMC support', desc: 'Cleaning, monitoring and fault response after commissioning.', href: '/services/industrial-solar-maintenance', label: 'Maintenance services' },
  { icon: Package, title: 'Panels, inverters & supply', desc: 'Distribution supply for projects and dealer partners in MP.', href: '/products', label: 'See products' },
];

function coverUrl(post: BlogPost, width: number): string | null {
  if (!post.coverImage) return null;
  try {
    return urlFor(post.coverImage).width(width).height(Math.round(width * 0.5625)).fit('crop').url();
  } catch {
    return null;
  }
}

export default function BlogPostContent({ post }: { post: BlogPost }) {
  const { isDay } = useTheme();
  const t = pageTheme(isDay);
  const [isScrolled, setIsScrolled] = useState(false);
  const [readingProgress, setReadingProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 50);
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setReadingProgress(height > 0 ? (winScroll / height) * 100 : 0);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  let wordCount = 0;
  if (Array.isArray(post.content)) {
    post.content.forEach((block) => {
      const b = block as { _type?: string; children?: ContentChild[] };
      if (b._type === 'block' && Array.isArray(b.children)) {
        b.children.forEach((child) => {
          if (child.text) wordCount += child.text.split(/\s+/).filter(Boolean).length;
        });
      }
    });
  }
  const readMinutes = Math.max(1, Math.ceil(wordCount / 200));
  const cover = coverUrl(post, 1600);
  const relatedPosts = post.relatedPosts || [];
  const postUrl = `https://www.autosyssunergy.com/blog/${post.slug.current}`;
  const shareText = `${post.title}${post.excerpt ? ` — ${post.excerpt}` : ''}`;

  const share = async (platform: string) => {
    if (platform === 'copy') {
      try {
        await navigator.clipboard.writeText(postUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        /* clipboard unavailable */
      }
      return;
    }
    const urls: Record<string, string> = {
      whatsapp: `https://wa.me/?text=${encodeURIComponent(`${shareText} ${postUrl}`)}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(postUrl)}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(postUrl)}`,
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(postUrl)}`,
    };
    window.open(urls[platform], '_blank', 'noopener,noreferrer');
  };

  return (
    <div className={`min-h-screen ${t.bg}`}>
      <Header isScrolled={isScrolled} nonSticky={true} />

      {/* Reading progress */}
      <div className="fixed left-0 top-0 z-50 h-1 w-full" aria-hidden="true">
        <div className="h-full bg-amber-400 transition-all duration-300" style={{ width: `${readingProgress}%` }} />
      </div>

      {/* Article hero band */}
      <section className="relative overflow-hidden bg-slate-900">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={cover || PAGE_MEDIA.factory}
          alt={(post.coverImage as { alt?: string })?.alt || post.title}
          loading="eager"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/70 to-slate-900/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
        <div className={`${CONTAINER} relative py-12 sm:py-16 lg:py-20`}>
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-[13px] font-semibold text-slate-300">
            <Link href="/" className="inline-flex min-h-[44px] items-center transition hover:text-white">Home</Link>
            <ChevronRight className="h-4 w-4 opacity-60" />
            <Link href="/blog" className="inline-flex min-h-[44px] items-center transition hover:text-white">Blog</Link>
            {post.category?.name ? (
              <>
                <ChevronRight className="h-4 w-4 opacity-60" />
                <span className="text-amber-300">{post.category.name}</span>
              </>
            ) : null}
          </nav>
          {post.category?.name ? (
            <p className="mt-2 inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[13px] font-bold uppercase tracking-[0.16em] text-amber-300 ring-1 ring-white/20 backdrop-blur-sm">
              {post.category.name}
            </p>
          ) : null}
          <h1 className="mt-4 max-w-4xl text-3xl font-black leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-5xl">
            {post.title}
          </h1>
          {post.excerpt ? (
            <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-slate-200 sm:mt-5 sm:text-lg">{post.excerpt}</p>
          ) : null}
          <div className="mt-6 flex flex-wrap gap-2">
            <span className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-semibold text-white ring-1 ring-white/20 backdrop-blur-sm">
              <CalendarDays className="h-4 w-4 text-amber-300" />
              {new Date(post.publishDate).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
            </span>
            <span className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-semibold text-white ring-1 ring-white/20 backdrop-blur-sm">
              <Clock className="h-4 w-4 text-amber-300" /> {readMinutes} min read
            </span>
            <span className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-semibold text-white ring-1 ring-white/20 backdrop-blur-sm">
              <Factory className="h-4 w-4 text-amber-300" /> Autosys Sunergy, Indore
            </span>
          </div>
        </div>
      </section>

      <section className={`${CONTAINER} ${SECTION}`}>
        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Article body */}
          <article className={`lg:col-span-8 ${CARD} ${t.card} p-6 sm:p-10`}>
            {post.excerpt ? (
              <div className={`mb-8 rounded-2xl border-l-4 border-amber-400 p-5 sm:p-6 ${isDay ? 'bg-amber-50' : 'bg-amber-500/10'}`}>
                <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-amber-600">In short</p>
                <p className={`mt-2 ${BODY} font-medium ${t.heading}`}>{post.excerpt}</p>
                {post.tags && post.tags.length > 0 ? (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span key={tag} className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[13px] font-bold ${t.chip}`}>
                        <Tag className="h-3.5 w-3.5" /> {tag}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            ) : null}
            <div className="mx-auto max-w-[72ch]">
              <RichText content={post.content} />
            </div>

            {/* Share band */}
            <div className={`mt-10 rounded-2xl p-5 sm:p-6 ${isDay ? 'bg-blue-50' : 'bg-white/5'}`}>
              <h2 className={`flex items-center gap-2 text-[17px] font-black tracking-tight ${t.heading}`}>
                <Share2 className="h-5 w-5 text-blue-600" /> Share this article
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  { platform: 'whatsapp', label: 'WhatsApp' },
                  { platform: 'linkedin', label: 'LinkedIn' },
                  { platform: 'facebook', label: 'Facebook' },
                  { platform: 'twitter', label: 'X (Twitter)' },
                ].map((s) => (
                  <button
                    key={s.platform}
                    type="button"
                    onClick={() => share(s.platform)}
                    className={`inline-flex min-h-[48px] items-center justify-center rounded-xl border px-5 py-3 text-sm font-semibold transition ${isDay ? 'border-slate-300 bg-white text-slate-700 hover:border-blue-600 hover:text-blue-700' : 'border-white/15 bg-white/5 text-slate-200 hover:border-blue-400'}`}
                  >
                    {s.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => share('copy')}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}
                  {copied ? 'Link copied' : 'Copy link'}
                </button>
              </div>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="space-y-5 lg:col-span-4 lg:sticky lg:top-28">
            <div className="rounded-2xl bg-slate-900 p-6 shadow-sm">
              <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-amber-300">Talk to the team</p>
              <h2 className="mt-2 text-xl font-black tracking-tight text-white">Questions on your facility?</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-300">
                Share your monthly electricity bill and roof area — we will respond with a site-specific proposal.
              </p>
              <div className="mt-5 flex flex-col gap-3">
                <WhatsAppButton />
                <CallButton outline />
              </div>
              <p className="mt-4 text-[13px] leading-relaxed text-slate-400">
                A-1/C, Pologround Industrial Area, Indore 452015
              </p>
            </div>

            <div className={`${CARD} ${t.card} p-6`}>
              <h2 className={`text-lg font-black tracking-tight ${t.heading}`}>Related services</h2>
              <div className="mt-4 space-y-2">
                {RELATED_SERVICES.map((s) => (
                  <Link
                    key={s.title}
                    href={s.href}
                    className={`group flex min-h-[56px] items-start gap-3 rounded-xl border px-4 py-3.5 transition ${isDay ? 'border-slate-200 hover:border-blue-300 hover:bg-blue-50' : 'border-white/10 hover:border-blue-400/50 hover:bg-white/5'}`}
                  >
                    <span className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${t.iconChip}`}>
                      <s.icon className="h-5 w-5" />
                    </span>
                    <span>
                      <span className={`block text-[15px] font-bold ${t.heading}`}>{s.title}</span>
                      <span className={`mt-0.5 block text-[13px] leading-relaxed ${t.body}`}>{s.desc}</span>
                      <span className="mt-1.5 inline-flex items-center gap-1 text-[13px] font-bold text-blue-700">
                        {s.label} <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div className={`${CARD} ${t.card} p-6`}>
              <h2 className={`text-lg font-black tracking-tight ${t.heading}`}>Article details</h2>
              <dl className="mt-4 space-y-3 text-[15px]">
                <div className="flex items-center justify-between gap-3">
                  <dt className={t.body}>Published</dt>
                  <dd className={`font-semibold ${t.heading}`}>
                    {new Date(post.publishDate).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className={t.body}>Reading time</dt>
                  <dd className={`font-semibold ${t.heading}`}>{readMinutes} min</dd>
                </div>
                {post.category?.name ? (
                  <div className="flex items-center justify-between gap-3">
                    <dt className={t.body}>Category</dt>
                    <dd className={`font-semibold ${t.heading}`}>{post.category.name}</dd>
                  </div>
                ) : null}
              </dl>
              <Link
                href="/blog"
                className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-blue-600 px-5 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-600 hover:text-white"
              >
                More articles <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>

        {/* Related articles */}
        {relatedPosts.length > 0 ? (
          <div className="mt-14">
            <SectionHead eyebrow="Keep reading" title="Related articles" theme={t} />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {relatedPosts.slice(0, 3).map((rp) => {
                const rpCover = coverUrl(rp, 800);
                return (
                  <article key={rp._id} className={`group flex flex-col overflow-hidden ${CARD} ${t.card}`}>
                    <Link href={`/blog/${rp.slug.current}`} className="relative block overflow-hidden" aria-label={rp.title}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={rpCover || PAGE_MEDIA.panel} alt={rp.title} loading="lazy" className="h-48 w-full object-cover transition duration-500 group-hover:scale-105" />
                      {rp.category?.name ? (
                        <span className="absolute left-3 top-3 rounded-full bg-slate-950/75 px-3 py-1.5 text-[13px] font-bold text-white backdrop-blur-sm">
                          {rp.category.name}
                        </span>
                      ) : null}
                    </Link>
                    <div className="flex flex-1 flex-col p-6">
                      <p className={`flex items-center gap-2 text-[13px] font-semibold ${t.body}`}>
                        <CalendarDays className="h-4 w-4 text-blue-600" />
                        {new Date(rp.publishDate).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}
                      </p>
                      <h3 className={`mt-3 text-lg font-black leading-snug tracking-tight ${t.heading}`}>
                        <Link href={`/blog/${rp.slug.current}`} className="transition hover:text-blue-700">{rp.title}</Link>
                      </h3>
                      {rp.excerpt ? <p className={`mt-2 flex-1 ${BODY} ${t.body}`}>{rp.excerpt}</p> : null}
                      <Link href={`/blog/${rp.slug.current}`} className="mt-5 inline-flex min-h-[44px] w-fit items-center gap-1.5 rounded-xl border border-blue-600 px-4 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-600 hover:text-white">
                        Read article <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        ) : null}
      </section>

      <CtaBand
        title="Planning a plant for your facility?"
        sub="Share your monthly electricity bill and roof area for a site-specific proposal. Dealer supply enquiries welcome."
        footnote="Autosys Sunergy · A-1/C, Pologround Industrial Area, Indore 452015"
      >
        <WhatsAppButton />
        <CallButton outline />
        <OutlineLink href="/contact">Industrial enquiry</OutlineLink>
        <OutlineLink href="/blog">More articles</OutlineLink>
      </CtaBand>
      <Footer />
    </div>
  );
}
