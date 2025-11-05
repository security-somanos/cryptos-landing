import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "glow" | "default";

type ButtonProps = {
  href?: string;
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
} & AnchorHTMLAttributes<HTMLAnchorElement>;

export default function Button({ href = "#", variant = "default", className = "", children, ...rest }: ButtonProps) {
  const variantClass = variant === "glow" ? "btn-glow text-[#96f048] leading-tight" : "";
  const baseClass = `font-rooberts items-center gap-2 ${variantClass} ${className}`.trim();

  return (
    <Link href={href} className={`${baseClass}`} {...rest}>
      {children}
    </Link>
  );
}


