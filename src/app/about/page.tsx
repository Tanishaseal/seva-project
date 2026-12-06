import { pageMetadata } from "@/config/metadata";
import { AboutUs } from "@/components/home/AboutUs";
import { siteConfig } from "@/config/site";

export const metadata = pageMetadata(
  "/about",
  `About Us | ${siteConfig.orgFullName}`,
  `Discover the story of ${siteConfig.orgFullName} ${siteConfig.subName}, serving communities through education, health, culture and social welfare since 1974.`,
);

export default function AboutPage() {
  return <AboutUs />;
}
