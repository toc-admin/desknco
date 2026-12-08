import Link from "next/link";
import { route } from "@/content/routes";
import { display, focusRing, Highlight, MicroLabel } from "./K3Ui";

const items = [
  {
    name: "Privatni ured",
    desc: "za timove 1–12, useljiv odmah",
    price: "od 560 €/mj",
    href: route("longTerm"),
  },
  {
    name: "Dnevni najam",
    desc: "ured na dan, bez ugovora",
    price: "od 60 €/dan",
    href: route("dailyRent"),
  },
  {
    name: "Soba za sastanke",
    desc: "do 8 osoba, po satu",
    price: "od 40 €/sat",
    href: route("meetingRooms"),
  },
  {
    name: "Virtualni ured",
    desc: "poslovna adresa za firmu",
    price: "od 55 €/mj",
    href: route("virtualOffice"),
  },
  {
    name: "Business Club",
    desc: "coworking članstvo",
    price: "od 110 €/mj",
    href: route("businessClub"),
  },
];

export default function K3Ledger() {
  return (
    <section className="px-6 py-28 md:py-32">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <MicroLabel>Ponuda</MicroLabel>
          <h2
            className={`${display} mt-6 text-3xl leading-[1.12] sm:text-4xl md:text-5xl`}
          >
            Jedna adresa. <Highlight>Pet načina rada.</Highlight>
          </h2>
        </div>

        <ul className="mt-16 border-b border-[#211E16]/10">
          {items.map((item) => (
            <li key={item.name} className="border-t border-[#211E16]/10">
              <Link
                href={item.href}
                className={`group grid grid-cols-[1fr_auto] items-baseline gap-x-6 rounded-sm py-6 md:py-7 ${focusRing}`}
              >
                <div>
                  <span className="block font-medium transition-colors duration-300 group-hover:text-[#3D5B45]">
                    {item.name}
                  </span>
                  <span className="mt-1 block text-sm text-[#211E16]/60">
                    {item.desc}
                  </span>
                </div>
                <span
                  className={`${display} text-xl md:text-2xl`}
                >
                  {item.price}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
