import type { Metadata } from "next";
import { UnderConstruction } from "@/components/construction/UnderConstruction";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `About Us | ${siteConfig.orgFullName}`,
  description: `About Us page for ${siteConfig.orgFullName} ${siteConfig.subName} - Page Under Construction.`,
};

export default function AboutPage() {
  return <UnderConstruction brandName="About Us" />;
}
