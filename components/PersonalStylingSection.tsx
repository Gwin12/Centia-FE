import React from "react";
import Image from "next/image";
import { DiamondButton, UnderlineButton } from "./DiamondButton";
import { getWhatsAppUrl } from "@/lib/catalog";

export function PersonalStylingSection() {
  const stylistWhatsApp = getWhatsAppUrl(
    "Hello CENTIA Collection! I'd love personal styling guidance and help choosing the right size and pieces for my wardrobe."
  );

  return (
    <section className="pt-[56px] pb-[40px] md:py-[88px] bg-[#ffffff]">
      <div className="side-padding grid grid-cols-1 md:grid-cols-2 items-center gap-x-[24px] gap-y-[56px]">
        {/* Left: Editorial Atelier Image + Frosted Glass CTA Bar (Keanis signature) */}
        <div className="order-2 md:order-1 lg:px-[48px]">
          <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#ece9e3]">
            <Image
              src="/images/editorial/styling-atelier.jpg"
              alt="CENTIA Collection quiet-luxury showroom wardrobe rail"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />

            {/* Signature Keanis Frosted Bottom Card */}
            <div className="absolute bottom-0 left-0 right-0 m-[8px] md:m-[12px] p-[14px_16px] md:p-[18px_20px] bg-[#f7f6f4]/72 backdrop-blur-[32px] flex flex-col sm:flex-row sm:items-center justify-between gap-[14px] border border-white/40">
              <h2 className="h6-caps text-[#0e0e0e] max-w-[235px] text-balance">
                let us{" "}
                <em className="font-editorial italic normal-case tracking-normal text-[17px]">
                  guide you
                </em>{" "}
                through every{" "}
                <em className="font-editorial italic normal-case tracking-normal text-[17px]">
                  fit
                </em>
                .
              </h2>
              <DiamondButton
                href={stylistWhatsApp}
                label="Get in Touch"
                external
                className="shrink-0 bg-transparent"
              />
            </div>
          </div>
        </div>

        {/* Right: Centered Editorial Copy + Underline CTA */}
        <div className="order-1 md:order-2">
          <div className="max-w-[453px] mx-auto text-center px-[8px]">
            <p className="small-caps text-[#0e0e0e]/55 mb-[16px]">
              Private Concierge Styling
            </p>
            <h2 className="h2-editorial text-[#0e0e0e] mb-[20px] md:mb-[24px] max-w-[340px] mx-auto">
              Make it uniquely <em className="italic">yours</em>
            </h2>
            <p className="body-s text-[#0e0e0e]/75 mb-[32px]">
              Select your ideal silhouette, fabric weight, and tailored fit.
              From custom length adjustments to curated capsule edits for
              travel, work, or evening occasions — our stylists assist you
              directly on WhatsApp for an effortless bespoke experience.
            </p>
            <UnderlineButton
              href={stylistWhatsApp}
              label="Chat with our stylist on WhatsApp"
              external
            />
          </div>
        </div>
      </div>
    </section>
  );
}
