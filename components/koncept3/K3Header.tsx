import Link from "next/link";
import { route } from "@/content/routes";
import K3Logo from "./K3Logo";
import { focusRing } from "./K3Ui";

const navLinks = [
  { label: "Prostori", href: route("longTerm") },
  { label: "Usluge", href: route("meetingRooms") },
  { label: "Kontakt", href: route("contact") },
];

export default function K3Header() {
  return (
    <header className="bg-[#F0ECE1]">
      <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-5 py-5 md:px-10 md:py-6">
        <nav aria-label="Glavna navigacija" className="hidden items-center gap-2 text-[15px] sm:flex">
          {navLinks.map((link, i) => (
            <span key={link.href} className="flex items-center gap-2">
              {i > 0 && (
                <span aria-hidden="true" className="opacity-40">
                  ·
                </span>
              )}
              <Link
                href={link.href}
                className={`rounded-sm opacity-80 transition-opacity hover:opacity-100 ${focusRing}`}
              >
                {link.label}
              </Link>
            </span>
          ))}
        </nav>
        <span className="sm:hidden" aria-hidden="true" />

        <Link
          href="/"
          aria-label="Desk&Co — naslovnica"
          className={`col-start-2 rounded-sm text-[#211E16] ${focusRing}`}
        >
          <K3Logo className="h-11 w-auto md:h-12" />
        </Link>

        <button
          type="button"
          disabled
          aria-label="Izbornik"
          className={`col-start-3 flex h-11 w-11 cursor-default flex-col items-center justify-center gap-[7px] justify-self-end rounded-full ${focusRing}`}
        >
          <span aria-hidden="true" className="block h-[1.5px] w-6 bg-[#211E16]" />
          <span aria-hidden="true" className="block h-[1.5px] w-6 bg-[#211E16]" />
        </button>
      </div>
    </header>
  );
}
