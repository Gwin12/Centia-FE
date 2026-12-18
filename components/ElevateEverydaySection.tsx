import React from "react";
import Image from "next/image";
import { UnderlineButton } from "./DiamondButton";
import { getWhatsAppUrl } from "@/lib/catalog";

export function ElevateEverydaySection() {
  return (
    <section className="bg-[#ece9e3] overflow-hidden grid lg:grid-cols-2 relative">
      {/* Subtle floating garment peek on far-left desktop edge (Keanis multi-image signature) */}
      <div className="hidden xl:block absolute top-1/2 -translate-y-1/2 -left-[120px] w-[240px] aspect-[3/4] bg-[#ffffff] shadow-sm overflow-hidden">
        <Image
          src="/images/products/oat-cashmere-knit.jpg"
          alt="CENTIA cashmere knit detail"
          fill
          sizes="240px"
          className="object-contain p-[10px]"
        />
      </div>

      {/* Left Column: Centered High-Impact Serif Statement */}
      <div className="relative flex flex-col items-center justify-center pt-[84px] pb-[64px] lg:py-[120px] side-padding">
        <div className="max-w-[460px] w-full text-center">
          <p className="small-caps text-[#0e0e0e]/55 mb-[18px]">
            Effortless Modern Uniform
          </p>
          <h2 className="h1-editorial text-[#0e0e0e] max-w-[320px] mx-auto">
            Elevate your <em className="italic">everyday</em>
          </h2>
          <p className="body-s text-[#0e0e0e]/70 mt-[20px] max-w-[360px] mx-auto">
            Clean architectural lines, breathable natural textiles, and pieces
            engineered to move seamlessly from morning meetings to evening
            dinners.
          </p>
          <div className="mt-[32px] lg:mt-[48px]">
            <UnderlineButton
              href={getWhatsAppUrl(
                "Hello CENTIA Collection! I'd like to shop your Elevate Your Everyday wardrobe essentials."
              )}
              label="Shop All Ready-to-Wear"
              external
            />
          </div>
        </div>
      </div>

      {/* Right Column: Overlapping Asymmetric Editorial + Pure-White Studio Garment Card */}
      <div className="relative flex p-[16px] lg:p-0 justify-end items-center min-h-[440px] lg:min-h-[760px]">
        {/* Tall Main Editorial Image */}
        <div className="relative w-[74%] lg:w-[70%] aspect-[3/4] lg:h-[760px] lg:aspect-auto overflow-hidden bg-[#dedad2]">
          <Image
            src="/images/editorial/everyday-tall.jpg"
            alt="CENTIA Collection sand silk blouse and ivory trousers editorial"
            fill
            sizes="(max-width: 1024px) 74vw, 35vw"
            className="object-cover object-top"
          />
        </div>

        {/* Floating Foreground White-Background Garment Card */}
        <div className="absolute top-1/2 -translate-y-1/2 left-[16px] lg:left-[28px] z-10 w-[44%] max-w-[265px] aspect-[3/4] bg-[#ffffff] shadow-[0_24px_60px_rgba(14,14,14,0.12)] border border-[#0e0e0e]/[0.06] overflow-hidden">
          <Image
            src="/images/products/ivory-blazer.jpg"
            alt="The Aurelia Ivory Wool Blazer on studio white background"
            fill
            sizes="265px"
            className="object-contain p-[10px]"
          />
        </div>
      </div>
    </section>
  );
}
