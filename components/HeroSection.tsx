"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { DiamondButton } from "./DiamondButton";
import { getWhatsAppUrl } from "@/lib/catalog";

const EDITORIAL_SLIDES = [
  {
    image: "/images/editorial/hero-right.jpg",
    alt: "CENTIA Collection tailored ivory wool coat editorial look",
    caption: "Look 01 — Sculpted Ivory Wool Coat & Charcoal Tailoring",
  },
  {
    image: "/images/categories/cat-dresses.jpg",
    alt: "CENTIA Collection champagne silk evening dress editorial look",
    caption: "Look 02 — Luminous Silk Satin Evening Silhouette",
  },
];

export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeSlide, setActiveSlide] = useState(0);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const nextSlide = () =>
    setActiveSlide((prev) => (prev + 1) % EDITORIAL_SLIDES.length);

  return (
    <section
      id="top"
      className="relative w-full bg-[#ece9e3] pt-[96px] lg:pt-[102px]"
    >
      {/* Keanis-style 50/50 split full-height hero */}
      <div className="flex flex-col lg:flex-row min-h-[82vh] lg:h-[calc(100vh-102px)] lg:min-h-[640px] w-full">
        {/* LEFT HALF: Looping High-Fashion Hero Video + Editorial Overlay */}
        <div className="relative w-full lg:w-1/2 min-h-[78vh] lg:min-h-full overflow-hidden bg-[#161513]">
          <video
            ref={videoRef}
            className="absolute inset-0 w-full h-full object-cover object-center scale-[1.01]"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/images/editorial/hero-video-poster.jpg"
          >
            <source src="/videos/hero.mp4" type="video/mp4" />
          </video>

          {/* Subtle luxury gradient veil for effortless text contrast */}
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0e0e0e]/75 via-[#0e0e0e]/20 to-[#0e0e0e]/15 pointer-events-none"
            aria-hidden="true"
          />

          {/* Subtle top-right video playback control */}
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause hero film" : "Play hero film"}
            className="absolute top-[18px] right-[18px] z-20 inline-flex items-center gap-[8px] px-[12px] py-[7px] bg-[#f7f6f4]/20 hover:bg-[#f7f6f4]/35 text-white backdrop-blur-md border border-white/25 transition-colors cursor-pointer"
          >
            <span className="w-[5px] h-[5px] rounded-full bg-white/90" />
            <span className="small-caps !text-[10px]">
              {isPlaying ? "Film Playing" : "Film Paused"}
            </span>
          </button>

          {/* Bottom-left editorial headline & diamond CTA matching Keanis */}
          <div className="relative z-10 h-full min-h-[78vh] lg:min-h-full flex flex-col justify-end p-[20px] sm:p-[28px] lg:p-[36px] xl:p-[44px] text-white">
            <p className="small-caps text-white/80 mb-[12px]">
              Centia Collection — Premium or Nothing
            </p>
            <h1 className="h1-editorial max-w-[560px] text-white mb-[24px] md:mb-[30px]">
              Redefining <em className="italic">wardrobe</em> : modern luxury
              ready-to-wear
            </h1>

            <div className="flex flex-wrap items-center gap-[12px]">
              <DiamondButton
                href={getWhatsAppUrl(
                  "Hello CENTIA Collection! I just visited your website and would like to inquire about placing an order."
                )}
                label="Order via WhatsApp"
                light
                external
              />
              <DiamondButton
                href="#ready-to-ship"
                label="Explore Collection"
                light
              />
            </div>
          </div>
        </div>

        {/* RIGHT HALF: Editorial Lookbook Portrait Panel (Desktop, mirroring Keanis #hero-image-2) */}
        <div className="hidden lg:block relative w-1/2 h-full overflow-hidden bg-[#ece9e3]">
          {EDITORIAL_SLIDES.map((slide, idx) => (
            <div
              key={slide.image}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                idx === activeSlide ? "opacity-100 z-10" : "opacity-0 z-0"
              }`}
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                priority={idx === 0}
                sizes="50vw"
                className="object-cover object-top"
              />
            </div>
          ))}

          {/* Bottom frosted editorial caption & subtle slide control */}
          <div className="absolute bottom-[24px] left-[24px] right-[24px] z-20 flex items-center justify-between px-[18px] py-[13px] bg-[#f7f6f4]/72 backdrop-blur-[28px] border border-[#0e0e0e]/[0.06]">
            <span className="small-caps text-[#0e0e0e]">
              {EDITORIAL_SLIDES[activeSlide].caption}
            </span>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Switch editorial look"
              className="inline-flex items-center gap-[10px] small-caps text-[#0e0e0e] hover:opacity-70 transition-opacity cursor-pointer"
            >
              <span>
                0{activeSlide + 1} / 0{EDITORIAL_SLIDES.length}
              </span>
              <span className="w-[18px] h-[1px] bg-[#0e0e0e]" />
              <span>Next</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
