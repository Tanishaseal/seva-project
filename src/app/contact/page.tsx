import { pageMetadata } from "@/config/metadata";
import { UnderConstruction } from "@/components/construction/UnderConstruction";
import { siteConfig } from "@/config/site";

export const metadata = pageMetadata(
  "/contact",
  `Contact Us | ${siteConfig.orgFullName}`,
  `Contact Us page for ${siteConfig.orgFullName} ${siteConfig.subName} - Website Under Construction.`,
);

export default function ContactPage() {
  return <UnderConstruction brandName="Contact Us" />;
}
