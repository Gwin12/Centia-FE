import React from "react";
import { USP_ITEMS } from "@/lib/catalog";

function UspIcon({ id }: { id: string }) {
  switch (id) {
    case "premium":
      return (
        <svg
          width="28"
          height="28"
          viewBox="0 0 28 28"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.15"
          className="mx-auto text-[#0e0e0e]"
        >
          <path d="M14 3.5L24.5 14L14 24.5L3.5 14L14 3.5Z" />
          <path d="M14 8.5L19.5 14L14 19.5L8.5 14L14 8.5Z" />
        </svg>
      );
    case "tailored":
      return (
        <svg
          width="28"
          height="28"
          viewBox="0 0 28 28"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.15"
          className="mx-auto text-[#0e0e0e]"
        >
          <path d="M4 11h20v6H4z" />
          <path d="M8 11v3M12 11v4M16 11v3M20 11v4" />
        </svg>
      );
    case "pricing":
      return (
        <svg
          width="28"
          height="28"
          viewBox="0 0 28 28"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.15"
          className="mx-auto text-[#0e0e0e]"
        >
          <circle cx="14" cy="14" r="9.5" />
          <path d="M10.5 14.5l2.3 2.3 4.7-5.1" />
        </svg>
      );
    default:
      return (
        <svg
          width="28"
          height="28"
          viewBox="0 0 28 28"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.15"
          className="mx-auto text-[#0e0e0e]"
        >
          <rect x="4.5" y="8" width="19" height="14" />
          <path d="M4.5 12.5h19" />
          <path d="M14 8v14" />
          <path d="M14 8c-1.5-3-4.5-3-4.5-1s3 1 4.5 1c1.5 0 4.5 1 4.5-1s-3-2-4.5 1Z" />
        </svg>
      );
  }
}

export function UspBanner() {
  return (
    <section
      aria-label="Why CENTIA Collection"
      className="side-padding py-[64px] md:py-[96px] bg-[#ffffff] border-t border-[#0e0e0e]/[0.06]"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-[40px] gap-x-[24px]">
        {USP_ITEMS.map((item) => (
          <div
            key={item.id}
            className="text-center px-[12px] md:px-[20px] flex flex-col items-center"
          >
            <UspIcon id={item.id} />
            <h2 className="h6-caps text-[#0e0e0e] mt-[22px] mb-[12px]">
              {item.title}
            </h2>
            <p className="body-s text-[#0e0e0e]/68 max-w-[270px]">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
