import Link from "next/link";
import type { ReactNode } from "react";

/** Fraunces display klasa — var definiran u app/koncept3/page.tsx */
export const display =
  'font-[family-name:var(--font-fraunces-k3)] font-medium [font-variation-settings:"SOFT"_40,"WONK"_0]';

/** Zajednički focus-visible stil za linkove i gumbe */
export const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D5B45]";

export function MicroLabel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`text-[11px] uppercase tracking-[0.18em] opacity-60 ${className}`}
    >
      {children}
    </p>
  );
}

/** Kurzivna fraza s blagom pozadinom — potpis ovog koncepta */
export function Highlight({ children }: { children: ReactNode }) {
  return (
    <em className="rounded-sm bg-[#E3E0CE] px-[0.15em] py-[0.02em] italic [-webkit-box-decoration-break:clone] [box-decoration-break:clone]">
      {children}
    </em>
  );
}

type PillProps = {
  href: string;
  children: ReactNode;
  variant?: "white" | "moss";
  className?: string;
};

export function PillLink({
  href,
  children,
  variant = "white",
  className = "",
}: PillProps) {
  const look =
    variant === "white"
      ? "bg-white text-[#211E16] shadow-sm hover:shadow-md"
      : "bg-[#3D5B45] text-[#F0ECE1] shadow-sm hover:shadow-md";
  return (
    <Link
      href={href}
      className={`inline-block rounded-full px-7 py-3.5 text-[15px] font-medium transition-shadow duration-300 ${look} ${focusRing} ${className}`}
    >
      {children}
    </Link>
  );
}
