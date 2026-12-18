import React from "react";
import Image from "next/image";
import { DiamondButton } from "./DiamondButton";
import { getWhatsAppUrl } from "@/lib/catalog";

export function CommitmentSection() {
  return (
    <section className="relative w-full min-h-[540px] lg:aspect-[16/9] lg:min-h-[620px] overflow-hidden text-[#0e0e0e]">
      {/* Full-bleed atmospheric architectural backdrop */}
      <div className="absolute inset-0">
        <Image
          src="/images/categories/cat-knitwear.jpg"
          alt="CENTIA Collection craftsmanship and tactile textiles"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Airy alabaster gradient veil on left for crisp Keanis-style black editorial typography */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#f7f6f4]/94 via-[#f7f6f4]/78 to-[#f7f6f4]/25"
          aria-hidden="true"
        />
      </div>

      {/* Content mirroring Keanis section_full_image_text */}
      <div className="relative z-10 side-padding py-[40px] md:py-[56px] h-full min-h-[540px] lg:min-h-[620px] flex flex-col justify-between">
        <h2 className="h5-caps text-[#0e0e0e]">
          Our commitment{" "}
          <em className="font-editorial italic normal-case tracking-normal text-[21px] md:text-[26px]">
            to you
          </em>
          .
        </h2>

        <div className="max-w-[680px] mt-[140px] lg:mt-0">
          <p className="h4-editorial text-[#0e0e0e]">
            Every garment is as personal to you as it is to us. Guided by our
            founding promise —{" "}
            <em className="italic">Premium or Nothing</em> — we obsess over
            every seam, drape, and natural textile so your wardrobe feels
            unmistakably refined season after season.
          </p>

          <div className="mt-[32px] md:mt-[56px] flex flex-wrap items-center gap-[12px]">
            <DiamondButton
              href={getWhatsAppUrl(
                "Hello CENTIA Collection! I'd love to speak with your concierge about placing a bespoke or ready-to-wear order."
              )}
              label="Speak with Concierge"
              external
            />
            <DiamondButton href="#ready-to-ship" label="View Ready-to-Ship" />
          </div>
        </div>
      </div>
    </section>
  );
}
