import Link from "next/link";
import { route } from "@/content/routes";
import { focusRing } from "./K3Ui";

export default function K3Footer() {
  return (
    <footer className="border-t border-[#211E16]/10 px-6 py-12">
      <div className="mx-auto grid max-w-6xl gap-6 text-sm opacity-70 sm:grid-cols-3">
        <p>Desk&Co · Poljačka 56, 10000 Zagreb</p>
        <p className="sm:text-center">
          <a
            href="mailto:recepcija@desknco.com"
            className={`rounded-sm underline-offset-4 hover:underline ${focusRing}`}
          >
            recepcija@desknco.com
          </a>{" "}
          ·{" "}
          <a
            href="tel:+38517730093"
            className={`rounded-sm underline-offset-4 hover:underline ${focusRing}`}
          >
            +385 1 7730 093
          </a>
        </p>
        <div className="flex gap-6 sm:justify-end">
          <Link
            href={route("privacy")}
            className={`rounded-sm underline-offset-4 hover:underline ${focusRing}`}
          >
            Politika privatnosti
          </Link>
          <Link
            href={route("terms")}
            className={`rounded-sm underline-offset-4 hover:underline ${focusRing}`}
          >
            Uvjeti korištenja
          </Link>
        </div>
      </div>
    </footer>
  );
}
