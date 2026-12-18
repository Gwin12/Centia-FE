"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { CATEGORY_CARDS, getWhatsAppUrl } from "@/lib/catalog";
import { NoLineButton } from "./DiamondButton";

export function CategoryCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (dir: "prev" | "next") => {
    const el = scrollRef.current;
    if (!el) return;
    const distance = el.clientWidth * 0.65;
    el.scrollBy({
      left: dir === "next" ? distance : -distance,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="categories"
      className="py-[56px] md:py-[88px] bg-[#ffffff] overflow-hidden"
    >
      <div className="side-padding">
        {/* Top bar mirroring Keanis: Shop all clothing | See what's most loved | Shop bestsellers */}
        <div className="flex flex-wrap items-center justify-between gap-[16px] small-caps mb-[20px] md:mb-[24px] pb-[14px] border-b border-[#0e0e0e]/[0.08]">
          <h3 className="hidden md:block text-[#0e0e0e]">Shop all clothing</h3>
          <div className="flex items-center justify-between md:justify-end gap-[24px] lg:gap-[64px] w-full md:w-auto">
            <p className="text-[#0e0e0e]/60">See what&apos;s most loved</p>
            <NoLineButton
              href={getWhatsAppUrl(
                "Hello CENTIA Collection! I'd love to see your bestselling pieces right now."
              )}
              label="Shop Bestsellers"
              external
              className="!py-0"
            />
          </div>
        </div>

        {/* Horizontal 5-Card Luxury Editorial Carousel */}
        <div className="relative">
          <div
            ref={scrollRef}
            className="flex gap-[6px] md:gap-[8px] overflow-x-auto scrollbar-hide snap-x snap-mandatory"
          >
            {CATEGORY_CARDS.map((card) => (
              <a
                key={card.id}
                href={getWhatsAppUrl(card.whatsappPrompt)}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex-none w-[78vw] sm:w-[46vw] lg:w-[27vw] xl:w-[23.8vw] aspect-[3/4] overflow-hidden bg-[#ece9e3] snap-start"
              >
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(max-width: 640px) 78vw, (max-width: 1024px) 46vw, 25vw"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                />
                {/* Soft bottom vignette for crisp light typography */}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#0e0e0e]/70 via-[#0e0e0e]/10 to-transparent"
                  aria-hidden="true"
                />

                <div className="absolute inset-0 p-[18px] md:p-[24px] flex flex-col justify-between text-[#f7f6f4]">
                  <div className="flex items-center justify-between">
                    <span className="small-caps !text-[10px] text-[#f7f6f4]/80">
                      {card.label}
                    </span>
                    <span className="small-caps !text-[10px] px-[8px] py-[4px] bg-[#f7f6f4]/18 backdrop-blur-md">
                      {card.pieceCount}
                    </span>
                  </div>

                  <div>
                    <h2 className="h4-editorial text-[#f7f6f4] mb-[10px]">
                      {card.title}
                    </h2>
                    <div className="inline-flex items-center gap-[10px] small-caps !text-[10px] text-[#f7f6f4]/90 group-hover:gap-[14px] transition-all">
                      <span>Shop via WhatsApp</span>
                      <span className="w-[5px] h-[5px] border border-[#f7f6f4] rotate-45 inline-block transition-colors group-hover:bg-[#f7f6f4]" />
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>

          {/* Desktop Carousel Controls */}
          <div className="hidden md:flex items-center justify-end gap-[8px] mt-[16px]">
            <button
              type="button"
              onClick={() => scrollByCard("prev")}
              aria-label="Previous categories"
              className="w-[38px] h-[38px] border border-[#0e0e0e]/20 hover:border-[#0e0e0e] flex items-center justify-center transition-colors cursor-pointer"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => scrollByCard("next")}
              aria-label="Next categories"
              className="w-[38px] h-[38px] border border-[#0e0e0e]/20 hover:border-[#0e0e0e] flex items-center justify-center transition-colors cursor-pointer"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
