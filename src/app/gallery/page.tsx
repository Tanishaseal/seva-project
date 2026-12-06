import { pageMetadata } from "@/config/metadata";
import { UnderConstruction } from "@/components/construction/UnderConstruction";
import { siteConfig } from "@/config/site";

export const metadata = pageMetadata(
  "/gallery",
  `Gallery | ${siteConfig.orgFullName}`,
  `Gallery page for ${siteConfig.orgFullName} ${siteConfig.subName} - Website Under Construction.`,
);

export default function GalleryPage() {
  return <UnderConstruction brandName="Gallery" />;
}
