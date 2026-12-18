import React from "react";

const EDITORIAL_NAMES = [
  { name: "VOGUE", style: "font-editorial tracking-[0.22em] text-[26px] md:text-[32px]" },
  { name: "HARPER'S BAZAAR", style: "font-editorial tracking-[0.14em] text-[20px] md:text-[25px]" },
  { name: "ELLE", style: "font-sans font-light tracking-[0.34em] text-[22px] md:text-[27px]" },
  { name: "GQ STYLE", style: "font-sans font-medium tracking-[0.2em] text-[19px] md:text-[23px]" },
  { name: "ARISE FASHION", style: "font-editorial italic tracking-[0.06em] text-[24px] md:text-[29px]" },
  { name: "WALLPAPER*", style: "font-sans font-light tracking-[0.18em] text-[18px] md:text-[22px]" },
  { name: "MONOCLE", style: "font-sans font-normal tracking-[0.26em] text-[17px] md:text-[21px]" },
];

export function PressMarquee() {
  return (
    <section
      aria-label="Editorial features"
      className="relative my-[40px] md:my-[76px] side-padding overflow-hidden"
    >
      <p className="h6-caps text-center text-[#0e0e0e]/70 mb-[32px] md:mb-[48px]">
        Our Story in Print
      </p>

      <div className="relative overflow-hidden py-[8px]">
        {/* Soft left & right fade edges matching Keanis */}
        <div
          className="pointer-events-none absolute top-0 left-0 z-10 h-full w-[56px] md:w-[110px] bg-gradient-to-r from-[#ffffff] to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute top-0 right-0 z-10 h-full w-[56px] md:w-[110px] bg-gradient-to-l from-[#ffffff] to-transparent"
          aria-hidden="true"
        />

        <div className="animate-centia-marquee items-center">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              className="flex items-center gap-[56px] md:gap-[92px] pr-[56px] md:pr-[92px]"
              aria-hidden={dup === 1}
            >
              {EDITORIAL_NAMES.map((item) => (
                <span
                  key={`${dup}-${item.name}`}
                  className={`${item.style} text-[#0e0e0e]/75 hover:text-[#0e0e0e] transition-colors select-none whitespace-nowrap`}
                >
                  {item.name}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
