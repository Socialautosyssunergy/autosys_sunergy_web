import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProjectDetailClient from './ProjectDetailClient';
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
  const sameSector = projects.filter(p => p.sector === project.sector);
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
  return (<>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
    <ProjectDetailClient project={project} related={related} sectorCount={sameSector.length} sectorCapacity={sameSector.reduce((sum, p) => sum + p.capacityKw, 0)} />
  </>);
}
