import { pageMetadata } from "@/config/metadata";
import { UnderConstruction } from "@/components/construction/UnderConstruction";
import { siteConfig } from "@/config/site";

export const metadata = pageMetadata(
  "/newsletter",
  `Newsletter | ${siteConfig.orgFullName}`,
  `Newsletter page for ${siteConfig.orgFullName} ${siteConfig.subName} - Website Under Construction.`,
);

export default function NewsletterPage() {
  return <UnderConstruction brandName="Newsletter" />;
}
