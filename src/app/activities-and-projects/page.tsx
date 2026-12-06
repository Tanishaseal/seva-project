import { pageMetadata } from "@/config/metadata";
import { UnderConstruction } from "@/components/construction/UnderConstruction";
import { siteConfig } from "@/config/site";

export const metadata = pageMetadata(
  "/activities-and-projects",
  `Activities and Projects | ${siteConfig.orgFullName}`,
  `Activities and Projects page for ${siteConfig.orgFullName} ${siteConfig.subName} - Page Under Construction.`,
);

export default function ActivitiesAndProjectsPage() {
  return <UnderConstruction brandName="Activities and Projects" />;
}
