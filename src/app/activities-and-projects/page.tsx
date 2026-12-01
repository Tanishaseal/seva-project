import type { Metadata } from "next";
import { UnderConstruction } from "@/components/construction/UnderConstruction";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Activities and Projects | ${siteConfig.orgFullName}`,
  description: `Activities and Projects page for ${siteConfig.orgFullName} ${siteConfig.subName} - Page Under Construction.`,
};

export default function ActivitiesAndProjectsPage() {
  return <UnderConstruction brandName="Activities and Projects" />;
}
