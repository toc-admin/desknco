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

const linkClass = `uppercase underline decoration-1 underline-offset-4 transition-colors hover:text-[#8A7262] ${K4_FOCUS}`;

/** Podnožje (NEXT referenca): logo + slogan | caps navigacija | golemi wordmark, ispod copyright traka. */
export default function K4Footer() {
  return (
    <footer className="border-t border-[#E5E5E5] bg-white">
      <div className="mx-auto grid w-full grid-cols-1 items-start gap-12 px-5 py-12 md:px-8 lg:grid-cols-[auto_1fr_auto] lg:gap-16">
        <div>
          <Link href="/" aria-label="Desk&Co — naslovna" className={`inline-block text-[#121212] ${K4_FOCUS}`}>
            <K3Logo className="h-10 w-auto" />
          </Link>
          <p className="mt-6 text-[11px] uppercase leading-[1.8] tracking-[0.2em] text-[#121212]/60">
            Mirna
            <br />
            strana
            <br />
            poslovanja
          </p>
        </div>

        <div className="lg:pt-2">
          <nav aria-label="Navigacija podnožja" className="flex flex-wrap items-baseline gap-x-8 gap-y-3 text-[12px] tracking-[0.12em] text-[#121212]">
            {NAV.map((item) => (
              <Link key={item.label} href={item.href} className={linkClass}>
                {item.label}
              </Link>
            ))}
          </nav>
          <a
            href="tel:+38517730093"
            className={`mt-6 inline-block text-[12px] tracking-[0.12em] text-[#121212] transition-colors hover:text-[#8A7262] ${K4_FOCUS}`}
          >
            +385 1 7730 093
          </a>
        </div>

        <div className="border-t border-[#E5E5E5] pt-8 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0 lg:text-right">
          <p className="text-5xl font-normal uppercase leading-none tracking-tight text-[#121212] md:text-6xl">
            Desk&amp;Co
          </p>
          <p className="mt-6 text-[11px] uppercase leading-[1.8] tracking-[0.2em] text-[#121212]/60">
            Servisirani uredi
            <br />
            Sobe za sastanke
            <br />
            Business club
          </p>
        </div>
      </div>

      <div className="mx-auto flex w-full flex-wrap items-baseline justify-between gap-x-8 gap-y-3 border-t border-[#E5E5E5] px-5 py-5 text-[11px] uppercase tracking-[0.14em] text-[#121212]/60 md:px-8">
        <p>© 2026 The Office Company d.o.o. Sva prava pridržana.</p>
        <p className="flex flex-wrap items-baseline gap-x-3 gap-y-2">
          <Link href={route("privacy")} className={linkClass}>
            Politika privatnosti
          </Link>
          <span aria-hidden="true">·</span>
          <Link href={route("terms")} className={linkClass}>
            Uvjeti korištenja
          </Link>
        </p>
      </div>
    </footer>
  );
}
