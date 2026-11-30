import React from "react";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { Navbar } from "@/components/layout/Navbar";

export function Header() {
  return (
    <header className="relative w-full bg-[#f5ede3] shadow-md border-b border-[#e2d4c0] overflow-hidden">
      {/* Top maroon decorative stripe (slim) */}
      <div className="h-1 w-full bg-[#7a0c0e] sm:h-1.5" />

      {/* Main banner container - compact height, horizontally balanced */}
      <div className="w-full flex items-center justify-between pl-2 sm:pl-5 md:pl-7 pr-0 pt-1 pb-0 gap-1 sm:gap-3 md:gap-4">
        {/* Left: Organization Logo (bigger and prominent) */}
        <div className="flex shrink-0 items-center justify-center py-0.5 sm:py-1">
          <Image
            src="/logo.png"
            alt="Devoted in Human Service - DKKOSP Seva Logo - ESTD : 1974"
            width={449}
            height={510}
            preload
            quality={95}
            className="h-18 w-auto object-contain drop-shadow-2xs transition-transform duration-200 hover:scale-105 sm:h-24 md:h-28 lg:h-32 xl:h-36"
          />
        </div>

        {/* Center: Organization Typography in the exact middle */}
        <div className="flex min-w-0 flex-1 flex-col items-center justify-center px-1 py-0.5 text-center my-auto">
          <h1 className="font-serif font-extrabold tracking-wide text-[#7a0c0e] text-[12px] leading-tight sm:text-lg md:text-2xl lg:text-3xl xl:text-4xl drop-shadow-2xs">
            SEVA PRATISHTHAN
          </h1>
          <p className="mt-0.5 font-serif font-semibold tracking-wider text-[#7a0c0e] text-[9px] leading-tight sm:text-sm md:text-base lg:text-lg xl:text-xl">
            DAKSHIN KALIKATA
          </p>
          <p className="mt-0.5 font-serif font-semibold tracking-wider text-[#7a0c0e] text-[9px] leading-tight sm:text-sm md:text-base lg:text-lg xl:text-xl">
            KRIRA O SANSKRITI PARISHAD
          </p>
        </div>

        {/* Right side: Dad Image larger and center-aligned with founder text below */}
        <div className="flex w-[72px] shrink-0 items-end justify-center self-end pr-2 leading-none sm:w-[200px] sm:pr-5 md:w-[230px] md:pr-7">
          <Image
            src="/dad.png"
            alt="Sri Ajay Kumar Das (Founder)"
            width={362}
            height={470}
            preload
            quality={100}
            className="block h-18 w-auto object-contain object-bottom align-bottom drop-shadow-2xs sm:h-24 md:h-28 lg:h-32 xl:h-36"
          />
        </div>
      </div>

      {/* Founder credit is centered on phones and beneath the portrait on larger screens. */}
      <div className="relative z-10 w-full bg-[#5d090a] py-0.5 sm:py-0.5">
        <div className="mx-auto px-2 text-center sm:ml-auto sm:mr-0 sm:w-[200px] sm:pl-0 sm:pr-5 md:w-[230px] md:pr-7">
          <span className="block font-serif text-[8px] font-semibold tracking-wider text-amber-100 sm:text-[10px] md:text-[11px]">
            {siteConfig.founder.toUpperCase()}
          </span>
        </div>
      </div>

      {/* Responsive primary navigation */}
      <Navbar />
    </header>
  );
}
