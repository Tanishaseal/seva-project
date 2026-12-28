import { pageMetadata } from "@/config/metadata";
import { Gallery } from "./Gallery";
import { siteConfig } from "@/config/site";

export const metadata = pageMetadata(
  "/gallery",
  `Gallery | ${siteConfig.orgFullName}`,
  "Explore photographs of Seva Pratishthan’s community gatherings, relief work, farming initiatives and health services.",
);

export default function GalleryPage() {
  return <Gallery />;
}
