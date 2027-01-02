'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, Calculator, CalendarDays, Clock, Factory, Landmark, Package, Search, Wrench } from 'lucide-react';
import { BlogPost, Category } from '@/types/blog';
import { urlFor } from '@/lib/sanity';
import { useTheme } from '@/contexts/ThemeContext';
import Header from '@/components/home/Header';
import Footer from '@/components/home/Footer';
import {
  BODY, CARD, CONTAINER, CallButton, CtaBand, HeroBand, OutlineLink, PAGE_MEDIA,
  SECTION, SectionHead, SisterCompanyBlock, WhatsAppButton, pageTheme, type PageTheme,
} from '@/components/pages/design';

/**
 * Blog listing (redesign batch 3, 2027-01-01). Presentation only — no new
 * posts. With a single published article the page stays full through a
 * featured card, topic routes into services, and enquiry blocks; no fake
 * articles are shown.
 */
interface BlogListingContentProps {
  posts: BlogPost[];
  featuredPosts: BlogPost[];
  categories: Category[];
}

const TOPICS = [
  { icon: Calculator, title: 'Plant sizing & cost factors', desc: 'How bill, load and roof decide capacity for a factory or warehouse.', href: '/services/industrial-ongrid-rooftop', label: 'Industrial services' },
  { icon: Landmark, title: 'Net metering in MP', desc: 'DISCOM application and meter process, handled with the project.', href: '/certifications', label: 'Documents & approvals' },
  { icon: Wrench, title: 'AMC & maintenance', desc: 'Cleaning, monitoring and fault response after commissioning.', href: '/services/industrial-solar-maintenance', label: 'Maintenance services' },
  { icon: Package, title: 'Dealer supply', desc: 'Panels, inverters and structures for dealer partners and vendors.', href: '/products', label: 'See products' },
];

function coverUrl(post: BlogPost, width: number): string | null {
  if (!post.coverImage) return null;
  try {
    return urlFor(post.coverImage).width(width).height(Math.round(width * 0.5625)).fit('crop').url();
  } catch {
    return null;
  }
}

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' });
}

function PostCard({ post, theme, isDay }: { post: BlogPost; theme: PageTheme; isDay: boolean }) {
  const cover = coverUrl(post, 800);
  return (
    <article className={`group flex flex-col overflow-hidden ${CARD} ${theme.card}`}>
      <Link href={`/blog/${post.slug.current}`} className="relative block overflow-hidden" aria-label={post.title}>
        {cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={cover} alt={post.title} loading="lazy" decoding="async" className="h-52 w-full object-cover transition duration-500 group-hover:scale-105" />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={PAGE_MEDIA.panel} alt="Close view of solar panel rows in warm sunlight" loading="lazy" decoding="async" className="h-52 w-full object-cover transition duration-500 group-hover:scale-105" />
        )}
        {post.category?.name ? (
          <span className="absolute left-3 top-3 rounded-full bg-slate-950/75 px-3 py-1.5 text-[13px] font-bold text-white backdrop-blur-sm">
            {post.category.name}
          </span>
        ) : null}
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <p className={`flex items-center gap-2 text-[13px] font-semibold ${theme.body}`}>
          <CalendarDays className="h-4 w-4 text-blue-600" /> {formatDate(post.publishDate)}
        </p>
        <h3 className={`mt-3 text-lg font-black leading-snug tracking-tight ${theme.heading}`}>
          <Link href={`/blog/${post.slug.current}`} className="transition hover:text-blue-700">{post.title}</Link>
        </h3>
        {post.excerpt ? <p className={`mt-2 flex-1 ${BODY} ${theme.body}`}>{post.excerpt}</p> : null}
        <Link
          href={`/blog/${post.slug.current}`}
          className={`mt-5 inline-flex min-h-[44px] w-fit items-center gap-1.5 rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${isDay ? 'border-blue-600 text-blue-700 hover:bg-blue-600 hover:text-white' : 'border-blue-400 text-blue-300 hover:bg-blue-500 hover:text-white'}`}
        >
          Read article <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}

export default function BlogListingContent({ posts, featuredPosts, categories }: BlogListingContentProps) {
  const { isDay } = useTheme();
  const t = pageTheme(isDay);
  const [isScrolled, setIsScrolled] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const categoryOptions = ['All', ...categories.map((cat) => cat.name)];
  const filteredPosts = posts.filter((post) => {
    const matchesCategory = selectedCategory === 'All' || post.category?.name === selectedCategory;
    const q = searchTerm.toLowerCase();
    const matchesSearch =
      searchTerm === '' ||
      post.title.toLowerCase().includes(q) ||
      (post.excerpt && post.excerpt.toLowerCase().includes(q)) ||
      (post.tags && post.tags.some((tag) => tag.toLowerCase().includes(q)));
    return matchesCategory && matchesSearch;
  });
  const isBrowsing = selectedCategory === 'All' && searchTerm === '';
  const featured = isBrowsing ? featuredPosts[0] || posts[0] : undefined;
  const rest = featured ? filteredPosts.filter((p) => p._id !== featured._id) : filteredPosts;
  const featuredCover = featured ? coverUrl(featured, 1200) : null;

  return (
    <div className={`min-h-screen ${t.bg}`}>
      <Header isScrolled={isScrolled} nonSticky={true} />
      <HeroBand
        eyebrow="Industrial Solar Blog"
        title={<>Guides for factories <span className="text-amber-300">&amp; businesses.</span></>}
        sub="Practical guides for factories and businesses in Madhya Pradesh — plant sizing, net metering, AMC and dealer supply. Home solar: sister company AutoSys Indore (autosyssolar.com)."
        image={PAGE_MEDIA.factory}
        imageAlt="Rooftop solar panels on an industrial factory building"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <WhatsAppButton label="Ask a question on WhatsApp" />
          <OutlineLink href="/services">Industrial services</OutlineLink>
        </div>
      </HeroBand>

      <section className={`${CONTAINER} ${SECTION}`}>
        {/* Search + category filter */}
        <div className={`${CARD} ${t.card} p-5 sm:p-6`}>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            <label className="relative flex-1">
              <span className="sr-only">Search articles</span>
              <Search className={`pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 ${t.body}`} />
              <input
                type="search"
                placeholder="Search articles, topics, or tags..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={`min-h-[52px] w-full rounded-xl border py-3 pl-12 pr-4 text-[15px] outline-none transition focus:border-blue-500 ${isDay ? 'border-slate-300 bg-white text-slate-900 placeholder-slate-500' : 'border-white/15 bg-white/5 text-white placeholder-slate-400'}`}
              />
            </label>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
              {categoryOptions.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={selectedCategory === category}
                  className={`min-h-[48px] rounded-xl px-5 py-3 text-sm font-bold transition ${
                    selectedCategory === category
                      ? 'bg-blue-600 text-white shadow-sm'
                      : isDay
                        ? 'border border-slate-300 bg-white text-slate-700 hover:border-blue-400 hover:text-blue-700'
                        : 'border border-white/15 bg-white/5 text-slate-200 hover:border-blue-400'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Featured article */}
        {featured ? (
          <div className="mt-10">
            <SectionHead eyebrow="Featured article" title="Start with the latest guide" theme={t} />
            <article className={`group grid overflow-hidden ${CARD} ${t.card} lg:grid-cols-2`}>
              <Link href={`/blog/${featured.slug.current}`} className="relative block min-h-[260px] overflow-hidden" aria-label={featured.title}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={featuredCover || PAGE_MEDIA.panel}
                  alt={featured.title}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                {featured.category?.name ? (
                  <span className="absolute left-4 top-4 rounded-full bg-slate-950/75 px-3.5 py-1.5 text-[13px] font-bold text-white backdrop-blur-sm">
                    {featured.category.name}
                  </span>
                ) : null}
              </Link>
              <div className="flex flex-col justify-center p-6 sm:p-10">
                <p className={`flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] font-semibold ${t.body}`}>
                  <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-4 w-4 text-blue-600" /> {formatDate(featured.publishDate)}</span>
                  <span className="inline-flex items-center gap-1.5"><Factory className="h-4 w-4 text-blue-600" /> Autosys Sunergy, Indore</span>
                </p>
                <h3 className={`mt-4 text-2xl font-black leading-tight tracking-tight sm:text-3xl ${t.heading}`}>
                  <Link href={`/blog/${featured.slug.current}`} className="transition hover:text-blue-700">{featured.title}</Link>
                </h3>
                {featured.excerpt ? <p className={`mt-3 ${BODY} ${t.body}`}>{featured.excerpt}</p> : null}
                {featured.tags && featured.tags.length > 0 ? (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {featured.tags.slice(0, 4).map((tag) => (
                      <span key={tag} className={`rounded-full px-3 py-1.5 text-[13px] font-bold ${t.chip}`}>#{tag}</span>
                    ))}
                  </div>
                ) : null}
                <Link
                  href={`/blog/${featured.slug.current}`}
                  className="mt-7 inline-flex min-h-[48px] w-fit items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Read the article <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          </div>
        ) : null}

        {/* Article grid / empty state */}
        <div className="mt-12">
          <SectionHead
            eyebrow={isBrowsing ? 'All articles' : 'Search results'}
            title={isBrowsing ? 'Latest articles' : 'Matching articles'}
            sub={
              filteredPosts.length > 0
                ? `${filteredPosts.length} article${filteredPosts.length !== 1 ? 's' : ''} published. More industrial guides are added as they are verified — no filler posts.`
                : undefined
            }
            theme={t}
          />
          {filteredPosts.length === 0 ? (
            <div className={`${CARD} ${t.card} p-8 text-center sm:p-12`}>
              <span className={`mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl ${t.iconChip}`}>
                <Search className="h-6 w-6" />
              </span>
              <h3 className={`mt-4 text-xl font-black tracking-tight ${t.heading}`}>No articles found</h3>
              <p className={`mx-auto mt-2 max-w-md ${BODY} ${t.body}`}>
                Try another search, or ask us directly on WhatsApp 8818880540 — a person answers, not a form.
              </p>
              <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                <WhatsAppButton />
                <button
                  type="button"
                  onClick={() => { setSearchTerm(''); setSelectedCategory('All'); }}
                  className={`inline-flex min-h-[48px] items-center justify-center rounded-xl border px-6 py-3 text-sm font-semibold transition ${isDay ? 'border-slate-300 text-slate-700 hover:border-blue-600 hover:text-blue-700' : 'border-white/20 text-slate-200 hover:border-blue-400'}`}
                >
                  Clear search
                </button>
              </div>
            </div>
          ) : rest.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((post) => (
                <PostCard key={post._id} post={post} theme={t} isDay={isDay} />
              ))}
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <div className="flex flex-col justify-between rounded-2xl bg-slate-900 p-6 shadow-sm">
                <div>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-amber-300 ring-1 ring-white/15">
                    <Clock className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-xl font-black tracking-tight text-white">More guides, verified first</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-slate-300">
                    New articles are published only after the numbers and process details are checked. Until the next
                    one lands, the topic routes below answer most facility questions.
                  </p>
                </div>
                <div className="mt-6"><WhatsAppButton label="WhatsApp 8818880540" /></div>
              </div>
              {TOPICS.slice(0, 2).map((topic) => (
                <div key={topic.title} className={`${CARD} ${t.card} flex flex-col p-6`}>
                  <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${t.iconChip}`}>
                    <topic.icon className="h-5 w-5" />
                  </span>
                  <h3 className={`mt-4 text-[17px] font-black leading-snug tracking-tight ${t.heading}`}>{topic.title}</h3>
                  <p className={`mt-2 flex-1 ${BODY} ${t.body}`}>{topic.desc}</p>
                  <Link href={topic.href} className="mt-4 inline-flex min-h-[44px] w-fit items-center gap-1.5 rounded-xl border border-blue-600 px-4 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-600 hover:text-white">
                    {topic.label} <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Topic routes */}
        <div className="mt-12">
          <SectionHead
            eyebrow="Browse by topic"
            title="Questions facilities ask us"
            sub="Each topic opens the service page that answers it in detail, with enquiry routes on the same page."
            theme={t}
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TOPICS.map((topic) => (
              <div key={topic.title} className={`${CARD} ${t.card} flex flex-col p-6`}>
                <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${t.iconChip}`}>
                  <topic.icon className="h-5 w-5" />
                </span>
                <h3 className={`mt-4 text-[17px] font-black leading-snug tracking-tight ${t.heading}`}>{topic.title}</h3>
                <p className={`mt-2 flex-1 ${BODY} ${t.body}`}>{topic.desc}</p>
                <Link href={topic.href} className="mt-4 inline-flex min-h-[44px] w-fit items-center gap-1.5 rounded-xl border border-blue-600 px-4 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-600 hover:text-white">
                  {topic.label} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
          <div className="mt-10"><SisterCompanyBlock theme={t} /></div>
        </div>
      </section>

      <CtaBand
        title="Planning a plant for your facility?"
        sub="Share your monthly electricity bill and roof area for a site-specific proposal. Dealer supply enquiries welcome."
        footnote="Autosys Sunergy · A-1/C, Pologround Industrial Area, Indore 452015"
      >
        <WhatsAppButton />
        <CallButton outline />
        <OutlineLink href="/contact">Industrial enquiry</OutlineLink>
      </CtaBand>
      <Footer />
    </div>
  );
}
