"use client";

import { useRef, useState } from "react";
import { route } from "@/content/routes";

type Offer = {
  title: string;
  href: string;
  fact: string;
  pre: string;
  amount: string;
  per: string;
};

const groups: { id: string; label: string; offers: Offer[] }[] = [
  {
    id: "tvrtke",
    label: "Za tvrtke",
    offers: [
      {
        title: "Privatni ured",
        href: route("longTerm"),
        fact: "za 1 do 12 osoba, namješten i useljiv odmah",
        pre: "od",
        amount: "560 €",
        per: "mjesečno",
      },
      {
        title: "Dnevni najam ureda",
        href: route("dailyRent"),
        fact: "cijeli ured na jedan dan, bez ugovora",
        pre: "od",
        amount: "60 €",
        per: "po danu",
      },
      {
        title: "Soba za sastanke",
        href: route("meetingRooms"),
        fact: "do 8 osoba, rezervacija po satu",
        pre: "od",
        amount: "40 €",
        per: "po satu",
      },
    ],
  },
  {
    id: "pojedinci",
    label: "Za pojedince",
    offers: [
      {
        title: "Business club",
        href: route("businessClub"),
        fact: "coworking članstvo s pristupom 24/7",
        pre: "od",
        amount: "110 €",
        per: "mjesečno",
      },
      {
        title: "Virtualni ured",
        href: route("virtualOffice"),
        fact: "poslovna adresa za vašu tvrtku",
        pre: "od",
        amount: "55 €",
        per: "mjesečno",
      },
    ],
  },
];

export default function OfferSwitcher() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const next =
      (active + (e.key === "ArrowRight" ? 1 : groups.length - 1)) %
      groups.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div>
      <div className="seg" role="tablist" aria-label="Ponuda">
        {groups.map((g, i) => (
          <button
            key={g.id}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${g.id}`}
            aria-selected={i === active}
            aria-controls={`panel-${g.id}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={onKeyDown}
          >
            {g.label}
          </button>
        ))}
      </div>

      {groups.map((g, i) => (
        <div
          key={g.id}
          role="tabpanel"
          id={`panel-${g.id}`}
          aria-labelledby={`tab-${g.id}`}
          className={`offer-panel${i === active ? "" : " is-off"}`}
        >
          {g.offers.map((o) => (
            <div className="offer-row" key={o.title}>
              <div>
                <h3>
                  <a href={o.href}>{o.title}</a>
                </h3>
                <p className="offer-fact">{o.fact}</p>
              </div>
              <p className="price">
                <b className="num">
                  <span className="price-pre">{o.pre} </span>
                  {o.amount}
                </b>
                <span>{o.per}</span>
              </p>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
