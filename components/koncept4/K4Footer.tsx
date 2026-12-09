import Link from "next/link";

import K3Logo from "@/components/koncept3/K3Logo";
import { route } from "@/content/routes";
import { K4_FOCUS } from "./K4Ui";

const linkClass = `uppercase underline decoration-1 underline-offset-4 transition-colors hover:text-[#8A7262] ${K4_FOCUS}`;

/** Podnožje: 4 kolone sitnog verzala iznad hairline gornjeg ruba. */
export default function K4Footer() {
  return (
    <footer className="border-t border-[#E5E5E5] bg-white">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-5 py-14 text-[12px] uppercase tracking-[0.12em] text-[#121212] sm:grid-cols-2 md:px-8 lg:grid-cols-4">
        <div>
          <K3Logo className="h-7 w-auto text-[#121212]" />
          <p className="mt-5 leading-relaxed text-[#121212]/70">
            Poljačka 56
            <br />
            10000 Zagreb
          </p>
        </div>

        <div className="flex flex-col items-start gap-3">
          <a href="mailto:recepcija@desknco.com" className={linkClass}>
            recepcija@desknco.com
          </a>
          <a href="tel:+38517730093" className={linkClass}>
            +385 1 7730 093
          </a>
        </div>

        <div className="flex flex-col items-start gap-3">
          <Link href={route("privacy")} className={linkClass}>
            Politika privatnosti
          </Link>
          <Link href={route("terms")} className={linkClass}>
            Uvjeti korištenja
          </Link>
        </div>

        <p className="text-[#121212]/60 lg:text-right">© 2026 The Office Company d.o.o.</p>
      </div>
    </footer>
  );
}
