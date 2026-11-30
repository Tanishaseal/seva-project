import type { Metadata } from "next";
import { AboutUs } from "@/components/home/AboutUs";
import { PhotoCarousel } from "@/components/home/PhotoCarousel";

export const metadata: Metadata = {
  title: "Seva Pratishthan | About Us",
};

export default function Home() {
  return (
    <>
      <PhotoCarousel />
      <AboutUs />
    </>
  );
}
