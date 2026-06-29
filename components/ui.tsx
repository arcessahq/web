import type { ReactNode } from "react";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-16 ${className}`}>
      {children}
    </div>
  );
}

export function SectionLabel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-block text-[13px] font-medium tracking-wide text-grey ${className}`}
    >
      {children}
    </span>
  );
}

export function Pill({ children }: { children: ReactNode }) {
  return (
    <span className="rounded px-1.5 py-0.5 text-[11px] font-semibold tracking-wide text-[#a6511f] bg-[#ffe3b066]">
      {children}
    </span>
  );
}

type HeadingProps = {
  children: ReactNode;
  as?: "h1" | "h2" | "h3";
  className?: string;
};

export function Heading({ children, as = "h2", className = "" }: HeadingProps) {
  const Tag = as;
  return (
    <Tag className={`font-display font-light text-heading ${className}`}>
      {children}
    </Tag>
  );
}

export function Stat({
  value,
  label,
  light = false,
}: {
  value: string;
  label: string;
  light?: boolean;
}) {
  return (
    <div>
      <div
        className={`font-display font-light text-5xl sm:text-6xl tracking-tight ${
          light ? "text-cream" : "text-heading"
        }`}
      >
        {value}
      </div>
      <p className={`mt-2 text-sm ${light ? "text-cream/70" : "text-grey"}`}>
        {label}
      </p>
    </div>
  );
}
