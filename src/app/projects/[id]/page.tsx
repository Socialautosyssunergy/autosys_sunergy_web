import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '@/components/home/Header';
import Footer from '@/components/home/Footer';
import { allProjects, formatCapacity } from '@/data/projects';
import { getProjectsWithFallback } from '@/lib/sanityCatalog';

export function generateStaticParams() { return allProjects.map(p => ({ id: p.slug })); }

async function find(slug: string) {
  const { projects } = await getProjectsWithFallback();
  return { project: projects.find(p => p.slug === slug), projects };
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const { project } = await find(id);
  if (!project) return { title: 'Project Not Found | Autosys Sunergy', robots: { index: false, follow: false } };
  const title = `${project.client} ${formatCapacity(project.capacityKw)} Solar Project, ${project.city}`;
  const description = `${formatCapacity(project.capacityKw)} on-grid solar system for ${project.client} (${project.sector}) in ${project.location} by Autosys Sunergy, industrial solar EPC in Madhya Pradesh. Enquiry: +91 8818880540.`;
  const url = `https://www.autosyssunergy.com/projects/${project.slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    // Without OG here the root layout's homepage OG title/url is inherited.
    openGraph: { title, description, url, siteName: 'Autosys Sunergy', type: 'website', locale: 'en_IN', images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Autosys Sunergy — industrial and commercial solar EPC, Indore' }] },
    twitter: { card: 'summary_large_image', title, description, images: ['/opengraph-image'] },
  };
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { project, projects } = await find(id);
  if (!project) notFound();
  const related = projects.filter(p => p.slug !== project.slug && (p.sector === project.sector || p.city === project.city)).slice(0, 4);
  const schema = { '@context': 'https://schema.org', '@type': 'Project',
    '@id': `https://www.autosyssunergy.com/projects/${project.slug}#project`,
    name: `${project.client} — ${formatCapacity(project.capacityKw)} on-grid solar`,
    description: `${formatCapacity(project.capacityKw)} ${project.system.toLowerCase()} for a ${project.sector.toLowerCase()} facility at ${project.location}, installed by Autosys Sunergy (industrial & commercial solar EPC, Madhya Pradesh). Enquiry: +91 8818880540.`,
    url: `https://www.autosyssunergy.com/projects/${project.slug}`,
    provider: { '@id': 'https://www.autosyssunergy.com/#organization' },
    location: { '@type': 'Place', name: project.location },
    ...(project.proofUrl ? { sameAs: project.proofUrl } : {}) };
  const breadcrumb = { '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.autosyssunergy.com' },
      { '@type': 'ListItem', position: 2, name: 'Industrial & Commercial Solar Projects', item: 'https://www.autosyssunergy.com/projects' },
      { '@type': 'ListItem', position: 3, name: `${project.client} ${formatCapacity(project.capacityKw)} Solar Project`, item: `https://www.autosyssunergy.com/projects/${project.slug}` },
    ] };
  return (<div className="min-h-screen bg-slate-50">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
    <Header isScrolled={false} />
    <main className="mx-auto max-w-5xl px-6 pb-20 pt-28">
      <Link href="/projects" className="text-sm font-semibold text-blue-700">← All solar projects</Link>
      <h1 className="mt-4 text-[28px] leading-tight md:text-4xl font-extrabold text-slate-900">{project.client} — {formatCapacity(project.capacityKw)} Solar Project, {project.city}</h1>
      <p className="mt-4 text-lg text-slate-700">{formatCapacity(project.capacityKw)} {project.system.toLowerCase()} for a {project.sector.toLowerCase()} facility at {project.location}. Industrial and commercial solar EPC by Autosys Sunergy, Madhya Pradesh.</p>
      {project.featured && project.demoVideo && (
        <div className="relative mt-8 aspect-video overflow-hidden rounded-2xl bg-slate-900">
          <video src={project.demoVideo} poster={project.demoImage} muted loop playsInline controls preload="metadata" className="h-full w-full object-cover" />
          <span className="absolute left-3 top-3 rounded bg-black/70 px-2 py-1 text-xs font-bold text-white">DEMO MEDIA — real project media coming</span>
        </div>)}
      <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[['Capacity', formatCapacity(project.capacityKw)], ['Sector', project.sector], ['Location', project.location], ['System', project.system]].map(([k, v]) => (
          <div key={k} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><dt className="text-xs font-bold uppercase tracking-wider text-slate-500">{k}</dt><dd className="mt-1 font-bold text-slate-900">{v}</dd></div>
        ))}
      </dl>
      {project.proofUrl && <p className="mt-6 text-slate-700">Client official website: <a href={project.proofUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-700 underline">{project.proofUrl.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}</a></p>}
      <div className="mt-8 flex flex-wrap gap-4">
        <a href="https://wa.me/918818880540" target="_blank" rel="noopener noreferrer" className="rounded-lg bg-green-600 px-6 py-3 font-semibold text-white">WhatsApp +91 88188 80540</a>
        <Link href="/contact" className="rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white">Plan a similar plant</Link>
        <Link href="/services" className="rounded-lg border border-blue-700 px-6 py-3 font-semibold text-blue-700">Solar EPC services</Link>
      </div>
      {related.length > 0 && (<><h2 className="mt-10 md:mt-14 text-2xl font-bold text-slate-900">More {project.sector} / {project.city} projects</h2>
        <ul className="mt-4 grid gap-4 md:grid-cols-2">{related.map(p => (
          <li key={p.slug} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <Link href={`/projects/${p.slug}`} className="font-bold text-slate-900 hover:text-blue-700">{p.client}</Link>
            <p className="mt-1 text-sm text-slate-600">{formatCapacity(p.capacityKw)} · {p.sector} · {p.location}</p>
          </li>))}</ul></>)}
    </main><Footer /></div>);
}
