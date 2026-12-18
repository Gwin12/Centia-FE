"use client";

import React, { useEffect, useState } from "react";
import { CentiaLogo } from "./CentiaLogo";

const LEFT_NAV_ITEMS = [
  "New In",
  "Tailoring",
  "Dresses",
  "Outerwear",
  "Knitwear",
  "Lookbook",
];

const RIGHT_NAV_ITEMS = ["Our Story", "Search", "Account", "Wishlist"];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [headerHovered, setHeaderHovered] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isSolid = scrolled || headerHovered || mobileMenuOpen;

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500 will-change-transform"
      onMouseEnter={() => setHeaderHovered(true)}
      onMouseLeave={() => setHeaderHovered(false)}
    >
      {/* Frosted announcement bar mirroring Keanis */}
      <div className="bg-[#c3cbce]/60 text-[#0e0e0e] backdrop-blur-[40px] border-b border-[#0e0e0e]/[0.06]">
        <div className="side-padding py-[8px] text-center nav-item">
          <span className="inline-flex flex-wrap items-center justify-center gap-x-[8px] gap-y-[2px]">
            <span>New Season Collection</span>
            <span className="opacity-40">—</span>
            <em className="font-editorial normal-case tracking-normal text-[14px] leading-none">
              Complimentary Lagos &amp; Express Nationwide Delivery
            </em>
            <span className="hidden sm:inline opacity-40">|</span>
            <span className="hidden sm:inline">
              Personal Styling via WhatsApp
            </span>
          </span>
        </div>
      </div>

      {/* Main Navigation Bar — UI-only nav items (non-functional as requested) */}
      <div
        className={`transition-colors duration-500 ${
          isSolid
            ? "bg-[#f7f6f4]/92 text-[#0e0e0e] backdrop-blur-[40px] border-b border-[#0e0e0e]/[0.08]"
            : "bg-[#f7f6f4]/72 lg:bg-[#f7f6f4]/60 text-[#0e0e0e] backdrop-blur-[28px]"
        }`}
      >
        {/* Desktop Header */}
        <div className="hidden lg:grid grid-cols-[1fr_auto_1fr] items-center side-padding h-[70px]">
          {/* Left Navigation — Pure UI */}
          <nav aria-label="Primary categories (preview UI)">
            <ul className="flex items-center gap-[22px] xl:gap-[26px]">
              {LEFT_NAV_ITEMS.map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    aria-disabled="true"
                    onClick={(e) => e.preventDefault()}
                    className="nav-item link-underline py-[4px] text-[#0e0e0e] hover:text-[#0e0e0e] cursor-pointer outline-none"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Center Logo */}
          <div className="flex items-center justify-center px-[24px]">
            <a
              href="#top"
              aria-label="CENTIA Collection Home"
              className="inline-flex items-center py-[2px]"
            >
              <CentiaLogo variant="header" tone="dark" />
            </a>
          </div>

          {/* Right Navigation — Pure UI */}
          <nav
            aria-label="Utility navigation (preview UI)"
            className="flex items-center justify-end"
          >
            <ul className="flex items-center gap-[22px] xl:gap-[26px]">
              {RIGHT_NAV_ITEMS.map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    aria-disabled="true"
                    onClick={(e) => e.preventDefault()}
                    className="nav-item link-underline py-[4px] text-[#0e0e0e] cursor-pointer outline-none"
                  >
                    {item}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  aria-disabled="true"
                  onClick={(e) => e.preventDefault()}
                  className="nav-item link-underline py-[4px] text-[#0e0e0e] inline-flex items-center gap-[6px] cursor-pointer outline-none"
                >
                  <span>Bag</span>
                  <span className="opacity-70">(0)</span>
                </button>
              </li>
            </ul>
          </nav>
        </div>

        {/* Mobile Header */}
        <div className="flex lg:hidden items-center justify-between side-padding h-[62px]">
          <div className="flex items-center gap-[16px] w-1/3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle menu preview"
              aria-expanded={mobileMenuOpen}
              className="flex flex-col justify-between w-[24px] h-[15px] py-[2px] cursor-pointer"
            >
              <span
                className={`block w-full h-[1px] bg-[#0e0e0e] transition-transform duration-300 ${
                  mobileMenuOpen ? "translate-y-[5px] rotate-45" : ""
                }`}
              />
              <span
                className={`block w-full h-[1px] bg-[#0e0e0e] transition-opacity duration-300 ${
                  mobileMenuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block w-full h-[1px] bg-[#0e0e0e] transition-transform duration-300 ${
                  mobileMenuOpen ? "-translate-y-[5px] -rotate-45" : ""
                }`}
              />
            </button>
            <button
              type="button"
              aria-disabled="true"
              onClick={(e) => e.preventDefault()}
              aria-label="Search (preview UI)"
              className="text-[#0e0e0e] opacity-85"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
            </button>
          </div>

          <a
            href="#top"
            aria-label="CENTIA Collection Home"
            className="inline-flex justify-center"
          >
            <CentiaLogo variant="header" tone="dark" />
          </a>

          <div className="flex items-center justify-end gap-[16px] w-1/3">
            <button
              type="button"
              aria-disabled="true"
              onClick={(e) => e.preventDefault()}
              aria-label="Wishlist (preview UI)"
              className="text-[#0e0e0e] opacity-85"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M12 20.5s-7.5-4.7-9.5-9C1 8.2 3 5 6.3 5c2 0 3.6 1.1 5.7 3.2C14.1 6.1 15.7 5 17.7 5 21 5 23 8.2 21.5 11.5c-2 4.3-9.5 9-9.5 9Z" />
              </svg>
            </button>
            <button
              type="button"
              aria-disabled="true"
              onClick={(e) => e.preventDefault()}
              aria-label="Bag (preview UI)"
              className="nav-item text-[#0e0e0e]"
            >
              Bag (0)
            </button>
          </div>
        </div>

        {/* Mobile Drawer Preview UI */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#f7f6f4] border-t border-[#0e0e0e]/10 side-padding py-[24px]">
            <ul className="flex flex-col gap-[16px]">
              {[...LEFT_NAV_ITEMS, "Our Story", "Account"].map((item) => (
                <li
                  key={item}
                  className="border-b border-[#0e0e0e]/[0.07] pb-[12px]"
                >
                  <button
                    type="button"
                    aria-disabled="true"
                    onClick={(e) => e.preventDefault()}
                    className="w-full flex items-center justify-between text-left nav-item text-[#0e0e0e]"
                  >
                    <span>{item}</span>
                    <span className="w-[5px] h-[5px] border border-[#0e0e0e]/50 rotate-45 inline-block" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
