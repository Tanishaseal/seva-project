import { pageMetadata } from "@/config/metadata";
import { notFound } from "next/navigation";
import { projects } from "@/config/projects";
import { UnderConstruction } from "@/components/construction/UnderConstruction";
import { VillageProgramme } from "./VillageProgramme";

const villageSlug = "seva-rural-village-development-program";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find(project => project.slug === slug);
  if (!project) notFound();
  return pageMetadata(
    `/activities-and-projects/${project.slug}`,
    `${project.name} | Seva Pratishthan`,
    slug === villageSlug
      ? "Explore Seva’s work with families in Purbagopalgunj, Sundarbans, from cyclone relief and farming support to free primary education and school meals."
      : `${project.name} — Page Under Construction.`,
  );
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find(project => project.slug === slug);
  if (!project) notFound();
  if (slug === villageSlug) return <VillageProgramme />;
  return <UnderConstruction brandName={project.name} />;
}
