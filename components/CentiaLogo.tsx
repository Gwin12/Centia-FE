import React from "react";

interface CentiaLogoProps {
  variant?: "header" | "full";
  tone?: "dark" | "light";
  className?: string;
}

/**
 * Faithful vector rendering of the CENTIA COLLECTION logo:
 * Flowing calligraphic "Centia", iconic royal-blue ribbon flourish & accent dots,
 * serif "COLLECTION" subtitle, and "PREMIUM OR NOTHING" signature mark.
 */
export function CentiaLogo({
  variant = "header",
  tone = "dark",
  className = "",
}: CentiaLogoProps) {
  const ink = tone === "light" ? "#FFFFFF" : "#0E0E0E";
  const accent = tone === "light" ? "#DCE3FF" : "#1B2C87";

  if (variant === "header") {
    return (
      <span
        className={`inline-flex flex-col items-center select-none leading-none ${className}`}
        aria-label="Centia Collection"
      >
        <span className="relative inline-flex items-baseline">
          <span
            className="font-script-logo text-[28px] md:text-[34px] leading-[0.85] tracking-[-0.01em]"
            style={{ color: ink }}
          >
            Centia
          </span>
          {/* Iconic royal-blue ribbon flourish & dots from the Centia sign */}
          <svg
            viewBox="0 0 64 46"
            className="w-[34px] h-[25px] md:w-[40px] md:h-[29px] -ml-[20px] -mt-[8px] pointer-events-none shrink-0"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M6 10 C22 2, 42 5, 41 18 C40 28, 26 27, 27 18 C28 9, 46 8, 54 20 C59 29, 53 40, 41 43"
              stroke={accent}
              strokeWidth="2.1"
              strokeLinecap="round"
            />
            <circle cx="13" cy="12" r="1.7" fill={accent} />
            <circle cx="43" cy="9" r="1.4" fill={accent} />
            <circle cx="53" cy="31" r="1.7" fill={accent} />
          </svg>
        </span>
        <span
          className="font-editorial text-[8.5px] md:text-[9.5px] tracking-[0.34em] uppercase -mt-[2px]"
          style={{ color: ink }}
        >
          COLLECTION
        </span>
      </span>
    );
  }

  return (
    <div
      className={`inline-flex flex-col items-center select-none leading-none ${className}`}
      aria-label="Centia Collection — Premium or Nothing"
    >
      <div className="relative inline-flex items-baseline">
        <span
          className="font-script-logo text-[48px] md:text-[58px] leading-[0.82]"
          style={{ color: ink }}
        >
          Centia
        </span>
        <svg
          viewBox="0 0 64 48"
          className="w-[54px] h-[40px] md:w-[64px] md:h-[48px] -ml-[32px] -mt-[12px] pointer-events-none shrink-0"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M5 11 C22 2, 43 5, 42 19 C41 29, 25 28, 27 18 C29 8, 47 8, 55 21 C61 30, 54 42, 40 45"
            stroke={accent}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="13" cy="13" r="1.9" fill={accent} />
          <circle cx="44" cy="9.5" r="1.5" fill={accent} />
          <circle cx="54" cy="32" r="1.9" fill={accent} />
        </svg>
      </div>
      <span
        className="font-editorial text-[12px] md:text-[14px] tracking-[0.36em] uppercase mt-[2px]"
        style={{ color: ink }}
      >
        COLLECTION
      </span>
      <span className="mt-[6px] inline-flex items-center gap-[5px] text-[8.5px] md:text-[9.5px] tracking-[0.22em] font-medium uppercase">
        <span style={{ color: accent }}>PREMIUM</span>
        <span style={{ color: ink, opacity: 0.7 }}>OR</span>
        <span style={{ color: accent }}>NOTHING</span>
      </span>
    </div>
  );
}
