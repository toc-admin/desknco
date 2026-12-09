import Link from "next/link";
import type { ReactNode } from "react";

/** Taupe focus prsten — jednak na svim linkovima koncepta 4. */
export const K4_FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A7262]";

type ArrowLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
};

/**
 * Švicarski link: verzal, podcrtano, ↗ strelica koja se na hover
 * pomakne 2 px gore-desno. Bez pill gumba — samo tipografija.
 */
export function K4ArrowLink({ href, children, className = "" }: ArrowLinkProps) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-baseline gap-1.5 uppercase underline decoration-1 underline-offset-4 ${K4_FOCUS} ${className}`}
    >
      <span>{children}</span>
      <span
        aria-hidden="true"
        className="inline-block no-underline transition-transform duration-200 group-hover:-translate-y-[2px] group-hover:translate-x-[2px]"
      >
        ↗
      </span>
    </Link>
  );
}

/** Mikro-etiketa sekcije: sitni verzal s širokim prorezom. */
export function K4Label({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`text-[11px] uppercase tracking-[0.2em] text-[#121212]/60 ${className}`}>
      {children}
    </p>
  );
}
