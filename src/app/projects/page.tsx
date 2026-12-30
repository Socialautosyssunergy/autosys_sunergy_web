import type { Metadata } from 'next';
import ProjectsClient from './ProjectsClient';
import { getProjectsWithFallback } from '@/lib/sanityCatalog';
import { formatCapacity } from '@/data/projects';

export const metadata: Metadata = {
  title: 'Solar Projects Portfolio | Industrial & Commercial Clients in MP',
  description: 'Autosys Sunergy on-grid solar projects: Trident Group 5.42 MW, Medicaps University 465 kW, Pushp Masale, Bonton Furniture and more across Indore, Ratlam, Jabalpur, Madhya Pradesh.',
  alternates: { canonical: 'https://www.autosyssunergy.com/projects' },
};

export default async function Page() {
  const { projects } = await getProjectsWithFallback();
  const total = projects.reduce((s, p) => s + p.capacityKw, 0);
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `Autosys Sunergy solar projects — ${projects.length} clients, ${formatCapacity(total)}`,
    itemListElement: projects.map((p, i) => ({
      '@type': 'ListItem', position: i + 1,
      item: {
        '@type': 'Project',
        name: `${p.client} — ${formatCapacity(p.capacityKw)} on-grid solar, ${p.city}`,
        url: `https://www.autosyssunergy.com/projects/${p.slug}`,
        location: { '@type': 'Place', name: p.location },
        ...(p.proofUrl ? { sameAs: p.proofUrl } : {}),
      },
    })),
  };
  return (<>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <ProjectsClient projects={projects} />
  </>);
}
