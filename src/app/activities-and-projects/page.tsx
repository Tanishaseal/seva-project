import { pageMetadata } from "@/config/metadata";
import Link from "next/link";
import { projects } from "@/config/projects";
import { siteConfig } from "@/config/site";

export const metadata = pageMetadata(
  "/activities-and-projects",
  `Activities and Projects | ${siteConfig.orgFullName}`,
  "Explore Seva Pratishthan’s rural development, training, research and mobile healthcare projects.",
);

export default function ActivitiesAndProjectsPage() {
  return (
    <section className="w-full bg-[#fffaf1] px-5 py-12 sm:py-16">
      <h1 className="text-center font-serif text-4xl font-bold text-[#791c20] sm:text-5xl">
        Activities and Projects
      </h1>
      <ul className="mx-auto mt-9 grid max-w-4xl gap-4 sm:grid-cols-2">
        {projects.map(project => (
          <li key={project.slug}>
            <Link href={`/activities-and-projects/${project.slug}`}
              className="flex h-full items-center justify-between gap-4 rounded-2xl border border-[#e6d4b8] bg-white p-6 text-lg font-semibold text-[#791c20] hover:border-[#be903e]">
              {project.name}
              <span aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
