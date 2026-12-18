"use client";

import React, { useState } from "react";
import { CentiaLogo } from "./CentiaLogo";
import { DiamondButton, NoLineButton } from "./DiamondButton";
import { WHATSAPP_DISPLAY, getWhatsAppUrl } from "@/lib/catalog";

const FOOTER_COLUMNS = [
  {
    heading: "Shop",
    links: [
      "Tailoring & Suits",
      "Silk & Evening Dresses",
      "Signature Outerwear",
      "Modern Knitwear",
      "Ready-to-Wear Sets",
    ],
  },
  {
    heading: "Maison",
    links: ["Our Story", "Fabric & Craft", "Lookbook Archive", "Journal"],
  },
  {
    heading: "Orders",
    links: [
      "Delivery & Dispatch",
      "Size & Fit Guide",
      "Garment Care",
      "FAQs",
    ],
  },
  {
    heading: "Client Care",
    links: [
      "Personal Styling",
      "Returns & Exchanges",
      "Privacy Policy",
      "Terms of Service",
    ],
  },
];

export function NewsletterAndFooter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  const whatsappDirect = getWhatsAppUrl(
    "Hello CENTIA Collection! I'd like to inquire about your clothing collections and place an order."
  );

  return (
    <>
      {/* Newsletter Band — Exact Keanis framed crystal border around warm ivory card */}
      <section className="border-[12px] md:border-[24px] border-[#f7f6f4] bg-[#ece9e3] px-[20px] py-[64px] md:py-[116px]">
        <div className="max-w-[780px] mx-auto text-center">
          <p className="small-caps text-[#0e0e0e]/60 mb-[16px]">
            A little something for you
          </p>
          <h2 className="h4-editorial text-[#0e0e0e] max-w-[540px] mx-auto mb-[32px] md:mb-[52px]">
            Receive 10% off your <em className="italic">first order</em> when
            you <em className="italic">subscribe</em> to the world of CENTIA.
          </h2>

          {subscribed ? (
            <div className="py-[18px] px-[24px] bg-[#f7f6f4] border border-[#0e0e0e]/10 max-w-[520px] mx-auto">
              <p className="font-editorial italic text-[20px] text-[#0e0e0e]">
                Welcome to the world of CENTIA. Your private invitation is on
                its way.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="max-w-[540px] mx-auto border-b border-[#0e0e0e] px-[4px] md:px-[12px] focus-within:bg-[#f7f6f4]/80 transition-colors"
            >
              <div className="flex items-center justify-between gap-[12px]">
                <label htmlFor="centia-newsletter" className="sr-only">
                  Email address
                </label>
                <input
                  id="centia-newsletter"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="w-full bg-transparent py-[16px] text-[15px] font-light text-[#0e0e0e] placeholder:text-[#0e0e0e]/45 outline-none"
                />
                <NoLineButton
                  type="submit"
                  label="Sign up"
                  className="shrink-0"
                />
              </div>
            </form>
          )}

          <p className="h6-caps !text-[10.5px] text-[#0e0e0e]/50 mt-[20px]">
            Private drops, seasonal lookbooks &amp; styling invitations.
          </p>
        </div>
      </section>

      {/* Luxury Footer mirroring Keanis */}
      <footer className="bg-[#ffffff] text-[#0e0e0e] pt-[56px] md:pt-[84px] pb-[36px] border-t border-[#0e0e0e]/[0.06]">
        <div className="side-padding">
          {/* Top Brand Statement + Full Centia Collection Logo */}
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-[36px] mb-[48px] md:mb-[64px]">
            <h2 className="h5-caps max-w-[360px] text-[#0e0e0e]">
              luxury{" "}
              <em className="font-editorial italic normal-case tracking-normal text-[22px] md:text-[25px]">
                contemporary
              </em>{" "}
              wardrobe pieces designed to be{" "}
              <em className="font-editorial italic normal-case tracking-normal text-[22px] md:text-[25px]">
                worn
              </em>{" "}
              and loved{" "}
              <em className="font-editorial italic normal-case tracking-normal text-[22px] md:text-[25px]">
                forever
              </em>
              .
            </h2>

            <CentiaLogo variant="full" tone="dark" className="self-start" />
          </div>

          {/* 4 Link Columns (Clean UI mirroring Keanis) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-[20px] gap-y-[32px] pb-[44px] border-b border-[#ece9e3]">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <h3 className="small-caps text-[#0e0e0e]/50 mb-[16px]">
                  {col.heading}
                </h3>
                <ul className="flex flex-col gap-[10px]">
                  {col.links.map((label) => (
                    <li key={label}>
                      <button
                        type="button"
                        aria-disabled="true"
                        onClick={(e) => e.preventDefault()}
                        className="text-[14px] font-light text-[#0e0e0e]/80 hover:text-[#0e0e0e] link-underline cursor-pointer text-left"
                      >
                        {label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Contact & Direct WhatsApp Concierge Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-y-[28px] gap-x-[20px] py-[40px] border-b border-[#ece9e3] text-[14px] font-light">
            <div className="flex flex-col gap-[6px]">
              <span className="small-caps text-[#0e0e0e]/50 mb-[4px]">
                Direct Concierge
              </span>
              <a
                href={whatsappDirect}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0e0e0e] hover:opacity-70 transition-opacity font-normal"
              >
                WhatsApp / Call: {WHATSAPP_DISPLAY}
              </a>
              <span className="text-[#0e0e0e]/65">
                concierge@centiacollection.com
              </span>
            </div>

            <div className="flex flex-col gap-[6px]">
              <span className="small-caps text-[#0e0e0e]/50 mb-[4px]">
                Private Appointments
              </span>
              <span className="text-[#0e0e0e]/75">
                Mon – Sat: 9:00 AM – 7:00 PM (WAT)
              </span>
              <span className="text-[#0e0e0e]/60">
                Nationwide &amp; Worldwide Dispatch
              </span>
            </div>

            <div className="flex flex-col gap-[6px]">
              <span className="small-caps text-[#0e0e0e]/50 mb-[4px]">
                Our Promise
              </span>
              <span className="text-[#0e0e0e]/75">
                Centia Collection — Premium or Nothing
              </span>
              <span className="text-[#0e0e0e]/60">
                Atelier-grade contemporary apparel
              </span>
            </div>

            <div className="flex flex-col items-start lg:items-end justify-center gap-[12px]">
              <span className="small-caps text-[#0e0e0e]/60">Need a hand?</span>
              <DiamondButton
                href={whatsappDirect}
                label="Order on WhatsApp"
                external
              />
            </div>
          </div>

          {/* Bottom Legal Row */}
          <div className="pt-[24px] flex flex-col sm:flex-row items-center justify-between gap-[12px] text-[11px] tracking-[0.06em] uppercase text-[#0e0e0e]/50">
            <span>
              &copy; 2026 CENTIA COLLECTION. All rights reserved.
            </span>
            <span>Premium or Nothing — Contemporary Fashion House</span>
          </div>
        </div>
      </footer>

      {/* Discreet Luxury Floating WhatsApp Concierge Button (mirroring Keanis WhatsApp plugin) */}
      <a
        href={whatsappDirect}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with CENTIA Collection on WhatsApp"
        className="fixed bottom-[20px] right-[20px] z-40 group inline-flex items-center gap-[10px] pl-[14px] pr-[16px] py-[11px] bg-[#0e0e0e] text-white shadow-[0_14px_36px_rgba(14,14,14,0.24)] border border-white/15 hover:bg-[#1c1c1c] transition-all duration-300"
      >
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="text-white shrink-0"
          aria-hidden="true"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2Zm5.82 14.01c-.24.69-1.42 1.31-1.97 1.39-.51.07-1.15.1-1.85-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.29-5.06-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.6-.37.8-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.6.84 2.06.91 2.21.08.15.13.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.65-.08.17-.2.74-.87.94-1.17.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.07.12.07.72-.17 1.41Z" />
        </svg>
        <span className="small-caps !text-[10px] text-white hidden sm:inline">
          WhatsApp Concierge
        </span>
      </a>
    </>
  );
}
