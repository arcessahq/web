import Link from "next/link";
import type { ComponentProps } from "react";

type Variant = "primary" | "secondary" | "secondary-light";

const base =
  "inline-flex items-center justify-center gap-2.5 h-10 px-5 rounded-lg text-[15px] font-medium transition-colors duration-200 whitespace-nowrap";

const variants: Record<Variant, string> = {
  primary: "bg-brand text-cream hover:bg-[#d85232]",
  secondary:
    "border border-grey-dark/20 text-ink hover:bg-ink/[0.04]",
  "secondary-light":
    "border border-cream/20 text-cream hover:bg-cream/[0.08]",
};

type ButtonProps = {
  variant?: Variant;
  className?: string;
} & ComponentProps<typeof Link>;

export function Button({
  variant = "primary",
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <Link className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </Link>
  );
}
