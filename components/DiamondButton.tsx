import React from "react";

interface DiamondButtonProps {
  href: string;
  label: string;
  light?: boolean;
  external?: boolean;
  className?: string;
}

export function DiamondButton({
  href,
  label,
  light = false,
  external = false,
  className = "",
}: DiamondButtonProps) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`button-diamond ${light ? "button-diamond--light" : ""} ${className}`}
    >
      <span className="btn-text-wrap small-caps">
        <span className="btn-text-primary">{label}</span>
        <span className="btn-text-clone" aria-hidden="true">
          {label}
        </span>
      </span>
    </a>
  );
}

interface UnderlineButtonProps {
  href: string;
  label: string;
  external?: boolean;
  className?: string;
}

export function UnderlineButton({
  href,
  label,
  external = false,
  className = "",
}: UnderlineButtonProps) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`button-underline ${className}`}
    >
      <span className="btn-text-wrap small-caps">
        <span className="btn-text-primary">{label}</span>
        <span className="btn-text-clone" aria-hidden="true">
          {label}
        </span>
      </span>
      <span className="diamond-mark" aria-hidden="true" />
    </a>
  );
}

interface NoLineButtonProps {
  href?: string;
  label: string;
  external?: boolean;
  type?: "button" | "submit";
  onClick?: () => void;
  className?: string;
}

export function NoLineButton({
  href,
  label,
  external = false,
  type = "button",
  onClick,
  className = "",
}: NoLineButtonProps) {
  const inner = (
    <>
      <span className="btn-text-wrap small-caps">
        <span className="btn-text-primary">{label}</span>
        <span className="btn-text-clone" aria-hidden="true">
          {label}
        </span>
      </span>
      <span className="diamond-mark" aria-hidden="true" />
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={`button-noline ${className}`}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`button-noline ${className}`}
    >
      {inner}
    </button>
  );
}
