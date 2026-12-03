import type { Metadata } from "next";
import { AboutUs } from "@/components/home/AboutUs";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `About Us | ${siteConfig.orgFullName}`,
  description: `Discover the story of ${siteConfig.orgFullName} ${siteConfig.subName}, serving communities through education, health, culture and social welfare since 1974.`,
};

export default function AboutPage() {
  return <AboutUs />;
}
