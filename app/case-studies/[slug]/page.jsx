import { notFound } from 'next/navigation';
import { getProjectBySlug, projects } from '@/lib/projects';
import CaseStudyContent from '@/components/CaseStudyContent';

export function generateStaticParams() {
  return projects.map(function(p) { return { slug: p.id }; });
}

export function generateMetadata({ params }) {
  var project = getProjectBySlug(params.slug);
  if (!project) return { title: 'Not Found' };
  return { title: project.title, description: project.tagline };
}

export default function CaseStudyPage({ params }) {
  var project = getProjectBySlug(params.slug);
  if (!project) notFound();
  return <CaseStudyContent project={project} />;
}
