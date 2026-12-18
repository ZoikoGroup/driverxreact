import Link from "next/link";
import type { ReactNode } from "react";
import { FONT_DISPLAY } from "./fonts";

export const COLORS = {
  navy: "#13263a",
  ink: "#0f2133",
  muted: "#56677a",
  green: "#1e5b55",
  teal: "#338a83",
  yellow: "#fcd018",
  mint: "#eaf3f2",
} as const;

export const FOCUS_RING =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#338a83]";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    // Same width and padding as the site navbar, so sections line up with the
    // logo on the left and the Get Connected button on the right.
    <div className={`mx-auto w-full max-w-[1368px] px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

export function Eyebrow({
  children,
  tone = "teal",
}: {
  children: ReactNode;
  tone?: "teal" | "light";
}) {
  return (
    <p
      className={`flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.12em] ${
        tone === "light" ? "text-[#6cd3c6]" : "text-[#338a83]"
      }`}
    >
      <span aria-hidden className="h-2 w-2 rounded-full bg-[#fcd018]" />
      {children}
    </p>
  );
}

export function YellowBar({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`block h-[5px] w-16 rounded-full bg-[#fcd018] ${className}`}
    />
  );
}

export const H2 = `${FONT_DISPLAY} text-[34px] font-bold leading-[1.08] tracking-[-0.01em] text-[#13263a] sm:text-[44px]`;

type SectionHeadProps = {
  id: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
};

export function SectionHead({
  id,
  eyebrow,
  title,
  description,
  className = "",
}: SectionHeadProps) {
  return (
    <div className={`flex max-w-[640px] flex-col gap-3 ${className}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 id={id} className={H2}>
        {title}
      </h2>
      <YellowBar className="mt-2" />
      {description ? (
        <p className="mt-4 text-[16px] leading-[1.6] text-[#4b5d6e]">
          {description}
        </p>
      ) : null}
    </div>
  );
}

const BUTTON_BASE = `inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full px-7 text-[15px] font-semibold transition-[filter,background-color,transform] duration-150 hover:-translate-y-px ${FOCUS_RING}`;

const BUTTON_VARIANTS = {
  yellow:
    "bg-[#fcd018] text-[#0f2133] shadow-[0_8px_24px_rgba(252,208,24,0.35)] hover:brightness-95",
  green:
    "bg-[#1e5b55] text-white shadow-[0_10px_24px_rgba(30,91,85,0.3)] hover:brightness-110",
  outline:
    "border border-[#338a83] bg-white text-[#1e5b55] hover:bg-[#eaf3f2]",
  ghost:
    "border border-white/40 text-white hover:bg-white/10",
} as const;

export type ButtonVariant = keyof typeof BUTTON_VARIANTS;

export function ButtonLink({
  href,
  variant = "yellow",
  arrow = false,
  children,
}: {
  href: string;
  variant?: ButtonVariant;
  arrow?: boolean;
  children: ReactNode;
}) {
  return (
    <Link href={href} className={`${BUTTON_BASE} ${BUTTON_VARIANTS[variant]}`}>
      {children}
      {arrow ? (
        <span aria-hidden className="text-[17px] leading-none">
          →
        </span>
      ) : null}
    </Link>
  );
}
