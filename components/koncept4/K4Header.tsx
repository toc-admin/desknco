import Link from "next/link";

import K3Logo from "@/components/koncept3/K3Logo";
import { route } from "@/content/routes";
import { K4_FOCUS } from "./K4Ui";

const NAV = [
  { label: "Naslovna", href: "/" },
  { label: "Prostori", href: route("longTerm") },
  { label: "Usluge", href: route("meetingRooms") },
  { label: "O nama", href: route("about") },
  { label: "Kontakt", href: route("contact") },
] as const;

/** Bijela traka s hairline donjim rubom: logo | centrirana caps navigacija | telefon + HR. */
export default function K4Header() {
  return (
    <header className="border-b border-[#E5E5E5] bg-white">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-6 px-5 md:px-8">
        <Link href="/" aria-label="Desk&Co — naslovna" className={`shrink-0 text-[#121212] ${K4_FOCUS}`}>
          <K3Logo className="h-8 w-auto" />
        </Link>

        <nav aria-label="Glavna navigacija" className="hidden items-center gap-8 lg:flex xl:gap-10">
          {NAV.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`text-[13px] uppercase tracking-[0.08em] text-[#121212] transition-colors hover:text-[#8A7262] ${K4_FOCUS}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-6">
          <a
            href="tel:+38517730093"
            className={`text-[13px] tracking-[0.08em] text-[#121212] transition-colors hover:text-[#8A7262] ${K4_FOCUS}`}
          >
            +385 1 7730 093
          </a>
          <span className="hidden text-[13px] uppercase tracking-[0.08em] text-[#121212]/70 sm:inline">
            HR <span aria-hidden="true">⌄</span>
          </span>
        </div>
      </div>
    </header>
  );
}
