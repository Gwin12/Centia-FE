"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  READY_TO_SHIP_PRODUCTS,
  getWhatsAppUrl,
  type ProductItem,
} from "@/lib/catalog";
import { NoLineButton } from "./DiamondButton";

const FILTER_TABS = [
  "All",
  "Tailoring",
  "Dresses",
  "Outerwear",
  "Knitwear",
  "Sets",
] as const;

export function ProductFeatureSection() {
  const [activeTab, setActiveTab] =
    useState<(typeof FILTER_TABS)[number]>("All");
  const [wishlist, setWishlist] = useState<Record<string, boolean>>({});
  const [selectedSwatches, setSelectedSwatches] = useState<
    Record<string, number>
  >({});

  const visibleProducts =
    activeTab === "All"
      ? READY_TO_SHIP_PRODUCTS
      : READY_TO_SHIP_PRODUCTS.filter((p) => p.category === activeTab);

  const toggleWishlist = (id: string) => {
    setWishlist((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="ready-to-ship"
      className="py-[88px] lg:py-[156px] bg-[#ffffff] overflow-hidden"
    >
      <div className="side-padding">
        {/* Heading mirroring Keanis: Explore our ready-to-ship collection */}
        <div className="text-center mb-[36px] md:mb-[52px]">
          <p className="small-caps text-[#0e0e0e]/60 mb-[14px]">
            Curated Studio Edit
          </p>
          <h2 className="h3-editorial max-w-[340px] sm:max-w-none mx-auto text-[#0e0e0e]">
            Explore our <em className="italic">ready-to-ship</em> collection
          </h2>
        </div>

        {/* Clean Category Filter Strip */}
        <div className="flex items-center justify-start sm:justify-center gap-[20px] md:gap-[32px] overflow-x-auto scrollbar-hide pb-[12px] mb-[36px] md:mb-[56px] border-b border-[#0e0e0e]/[0.08]">
          {FILTER_TABS.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`small-caps pb-[12px] -mb-[13px] shrink-0 transition-colors cursor-pointer border-b ${
                  active
                    ? "text-[#0e0e0e] border-[#0e0e0e]"
                    : "text-[#0e0e0e]/45 border-transparent hover:text-[#0e0e0e]/80"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* 5-Column White-Background Studio Product Grid */}
        <div
          className={`grid gap-x-[14px] gap-y-[40px] ${
            visibleProducts.length === 1
              ? "grid-cols-1 max-w-[340px] mx-auto"
              : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-5"
          }`}
        >
          {visibleProducts.map((product: ProductItem) => {
            const swatchIdx = selectedSwatches[product.id] ?? 0;
            const activeSwatch =
              product.swatches[swatchIdx] ?? product.swatches[0];
            const isLiked = !!wishlist[product.id];
            const whatsappHref = getWhatsAppUrl(
              `Hello CENTIA Collection! I would like to order "${product.name}" in ${activeSwatch.name} (${product.price}). Please let me know available sizes.`
            );

            return (
              <article
                key={product.id}
                className="group relative flex flex-col h-full"
              >
                {/* Pure White Studio Image Container */}
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#ffffff] border border-[#0e0e0e]/[0.06]">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                    className="object-contain p-[8px] transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />

                  {/* Top-Right Frosted Badge (matching Keanis bg-crystal-56 backdrop-blur) */}
                  {product.badge && (
                    <div className="absolute top-[8px] right-[8px] z-10 pointer-events-none">
                      <span className="inline-block bg-[#f7f6f4]/80 text-[#0e0e0e]/75 backdrop-blur-[20px] px-[8px] py-[5px] small-caps !text-[9.5px]">
                        {product.badge}
                      </span>
                    </div>
                  )}

                  {/* Top-Left Wishlist Heart UI */}
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    aria-label={
                      isLiked ? "Remove from wishlist" : "Save to wishlist"
                    }
                    className={`absolute top-[8px] left-[8px] z-10 w-[32px] h-[32px] flex items-center justify-center bg-[#ffffff]/80 backdrop-blur-sm transition-all duration-300 cursor-pointer ${
                      isLiked
                        ? "opacity-100 text-[#0e0e0e]"
                        : "opacity-80 md:opacity-0 md:group-hover:opacity-100 text-[#0e0e0e]/70 hover:text-[#0e0e0e]"
                    }`}
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill={isLiked ? "currentColor" : "none"}
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path d="M12 20.5s-7.5-4.7-9.5-9C1 8.2 3 5 6.3 5c2 0 3.6 1.1 5.7 3.2C14.1 6.1 15.7 5 17.7 5 21 5 23 8.2 21.5 11.5c-2 4.3-9.5 9-9.5 9Z" />
                    </svg>
                  </button>

                  {/* Quick Order on WhatsApp slide-up bar */}
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute inset-x-[8px] bottom-[8px] z-10 flex items-center justify-between px-[12px] py-[10px] bg-[#0e0e0e]/92 text-white backdrop-blur-md translate-y-[calc(100%+12px)] group-hover:translate-y-0 transition-transform duration-400 ease-out"
                  >
                    <span className="small-caps !text-[10px] text-white">
                      Order via WhatsApp
                    </span>
                    <span className="w-[5px] h-[5px] border border-white rotate-45 inline-block" />
                  </a>
                </div>

                {/* Product Metadata matching Keanis clean hierarchy */}
                <div className="pt-[14px] flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-[8px] mb-[6px]">
                    <span className="small-caps !text-[9.5px] text-[#0e0e0e]/50">
                      {product.category}
                    </span>
                    <span className="text-[13px] font-normal tracking-[0.02em] text-[#0e0e0e]">
                      {product.price}
                    </span>
                  </div>

                  <h3 className="h6-editorial text-[#0e0e0e] mb-[10px] line-clamp-2">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:opacity-70 transition-opacity"
                    >
                      {product.name}
                    </a>
                  </h3>

                  {/* Swatches & Color Name */}
                  <div className="mt-auto pt-[6px] flex items-center justify-between gap-[8px]">
                    <div
                      className="flex items-center gap-[8px]"
                      role="group"
                      aria-label={`Color options for ${product.name}`}
                    >
                      {product.swatches.map((swatch, idx) => (
                        <button
                          key={swatch.name}
                          type="button"
                          title={swatch.name}
                          aria-label={swatch.name}
                          onClick={() =>
                            setSelectedSwatches((prev) => ({
                              ...prev,
                              [product.id]: idx,
                            }))
                          }
                          className={`w-[13px] h-[13px] rounded-full border transition-all cursor-pointer ${
                            idx === swatchIdx
                              ? "ring-1 ring-offset-2 ring-[#0e0e0e] border-[#0e0e0e]/30"
                              : "border-[#0e0e0e]/20 hover:scale-110"
                          }`}
                          style={{ backgroundColor: swatch.hex }}
                        />
                      ))}
                    </div>
                    <span className="text-[11px] font-light text-[#0e0e0e]/55 truncate">
                      {activeSwatch.name}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom strip CTA */}
        <div className="mt-[48px] md:mt-[64px] flex justify-center">
          <NoLineButton
            href={getWhatsAppUrl(
              "Hello CENTIA Collection! Please send me your full ready-to-ship catalogue and lookbook."
            )}
            label="Request Full Catalogue on WhatsApp"
            external
          />
        </div>
      </div>
    </section>
  );
}
