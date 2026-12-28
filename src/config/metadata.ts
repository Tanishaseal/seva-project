import type { Metadata } from "next";
import { siteConfig } from "./site";

export function pageMetadata(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    openGraph: {
      title: title,
      description: description,
      url: path,
      siteName: siteConfig.orgFullName,
      images: [
        {
          url: "/logo.jpg",
          width: 1280,
          height: 1254,
          alt: `${siteConfig.name} Logo`,
          type: "image/jpeg",
        },
        {
          url: "/logo.png",
          width: 1280,
          height: 1254,
          alt: `${siteConfig.name} Logo`,
          type: "image/png",
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary",
      title: title,
      description: description,
      images: ["/logo.jpg"],
    },
  };
}
