export interface NavLink {
  label: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  orgFullName: string;
  subName: string;
  tagline: string;
  founder: string;
  established: string;
  title: string;
  description: string;
  statusText: string;
  message: string;
  year: number;
  navLinks: NavLink[];
}

export const siteConfig: SiteConfig = {
  name: "Seva Pratishthan",
  orgFullName: "Dakshin Kalikata Krira O Sanskriti Parishad",
  subName: "(Seva Pratishthan)",
  tagline: "Devoted in Human Service • ESTD. 1974",
  founder: "Founder Sri Ajay Kumar Das",
  established: "1974",
  title: "SEVA PRATISHTHAN | DAKSHIN KALIKATA KRIRA O SANSKRITI PARISHAD",
  description:
    "Explore Seva Pratishthan’s projects and initiatives in education, healthcare, rural development, skill training, sports, culture and social welfare. Serving communities since 1974.",
  statusText: "In Active Development",
  message:
    "Our official website is currently under construction as we prepare our digital platform to serve the community. We are working hard behind the scenes to launch soon.",
  year: new Date().getFullYear(),
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Gallery", href: "/gallery" },
    { label: "Activities and Projects", href: "/activities-and-projects" },
    { label: "Contact Us", href: "/contact" },
  ],
};
