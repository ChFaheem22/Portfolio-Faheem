import { notFound, permanentRedirect } from 'next/navigation';
import { projects } from '../data';

export function generateStaticParams() {
  return projects.filter(p => p.hasCaseStudy).map(p=>({slug:p.slug}));
}

export default async function LegacyCaseStudy({params}) {
  const {slug} = await params;
  const project = projects.find(p=>p.slug===slug);
  if (!project) notFound();
  permanentRedirect(project.hasCaseStudy ? `/#case-study-${slug}` : `/#${slug}`);
}
