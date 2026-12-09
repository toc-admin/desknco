"use client";

import { useState } from "react";
import Link from "next/link";

import { route } from "@/content/routes";
import { K4_FOCUS, K4Label } from "./K4Ui";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

const inputClass =
  "w-full rounded-none border-0 border-b border-[#E5E5E5] bg-transparent px-0 py-4 text-base text-[#121212] placeholder:text-[#121212]/40 focus:border-[#121212] focus:outline-none focus:ring-0 transition-colors";

type FormStatus = "idle" | "sending" | "success" | "error";

/** Klijentski formular: tri underline polja → Web3Forms POST + generate_lead push. */
function K4ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState(false);
  const [status, setStatus] = useState<FormStatus>("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY,
          name,
          email,
          message,
          subject: "Novi upit (koncept4) — Desk&Co",
          from_name: "Desk&Co Website",
          replyto: email,
          botcheck,
          lp_slug: "/koncept4",
        }),
      });

      const result = (await response.json()) as { success?: boolean };

      if (result.success) {
        setStatus("success");
        setName("");
        setEmail("");
        setMessage("");
        window.dataLayer?.push({
          event: "generate_lead",
          form_location: "/koncept4",
        });
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setStatus("error");
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate={false}>
      <div className="flex flex-col gap-2">
        <label htmlFor="k4-name" className="sr-only">
          Vaše ime (obavezno)
        </label>
        <input
          id="k4-name"
          type="text"
          name="name"
          autoComplete="name"
          placeholder="Vaše ime*"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className={inputClass}
        />

        <label htmlFor="k4-email" className="sr-only">
          Email adresa (obavezno)
        </label>
        <input
          id="k4-email"
          type="email"
          name="email"
          autoComplete="email"
          placeholder="Email adresa*"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className={inputClass}
        />

        <label htmlFor="k4-message" className="sr-only">
          Vaša poruka (neobavezno)
        </label>
        <textarea
          id="k4-message"
          name="message"
          placeholder="Vaša poruka (neobavezno)"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={2}
          className={`${inputClass} resize-none`}
        />
      </div>

      {/* Honeypot protiv spama — skriven od ljudi i čitača */}
      <input
        type="checkbox"
        name="botcheck"
        checked={botcheck}
        onChange={(e) => setBotcheck(e.target.checked)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        style={{ display: "none" }}
      />

      <div className="mt-10">
        <button
          type="submit"
          disabled={status === "sending"}
          className={`group inline-flex items-baseline gap-1.5 text-[14px] uppercase tracking-[0.08em] text-[#121212] underline decoration-1 underline-offset-4 transition-colors hover:text-[#8A7262] disabled:opacity-50 ${K4_FOCUS}`}
        >
          <span>{status === "sending" ? "Šalje se…" : "Pošalji upit"}</span>
          <span
            aria-hidden="true"
            className="inline-block transition-transform duration-200 group-hover:-translate-y-[2px] group-hover:translate-x-[2px] motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
          >
            ↗
          </span>
        </button>
      </div>

      <div aria-live="polite" className="min-h-[1.5rem]">
        {status === "success" ? (
          <p className="mt-4 text-sm text-[#121212]">
            Hvala — javljamo se u roku jednog radnog dana.
          </p>
        ) : null}
        {status === "error" ? (
          <p className="mt-4 text-sm text-[#8A7262]">
            Greška pri slanju. Molimo pokušajte ponovno ili nas nazovite.
          </p>
        ) : null}
      </div>

      <p className="mt-6 text-xs leading-relaxed text-[#121212]/50">
        Slanjem upita prihvaćate našu{" "}
        <Link
          href={route("privacy")}
          className={`underline decoration-1 underline-offset-2 transition-colors hover:text-[#8A7262] ${K4_FOCUS}`}
        >
          Politiku privatnosti
        </Link>
        .
      </p>
    </form>
  );
}

/** Rotirajući kružni pečat: SVG textPath, 30 s po okretu, pauziran uz prefers-reduced-motion. */
function K4Stamp() {
  return (
    <div aria-hidden="true" className="pointer-events-none select-none opacity-40">
      <style>{`
        @keyframes k4-stamp-spin { to { transform: rotate(360deg); } }
        .k4-stamp { animation: k4-stamp-spin 30s linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          .k4-stamp { animation: none; }
        }
      `}</style>
      <svg viewBox="0 0 120 120" className="k4-stamp h-28 w-28" role="presentation">
        <defs>
          <path
            id="k4-stamp-circle"
            d="M 60,60 m -46,0 a 46,46 0 1,1 92,0 a 46,46 0 1,1 -92,0"
          />
        </defs>
        <text
          fill="#121212"
          fontSize="11.5"
          letterSpacing="2.5"
          style={{ textTransform: "uppercase" }}
        >
          <textPath href="#k4-stamp-circle">DESK&amp;CO · ZGRADA TOZ-A · OD 1937. ·</textPath>
        </text>
      </svg>
    </div>
  );
}

/**
 * Kontakt sekcija (NEXT referenca): lijevo golemi caps naslov + kontakt podaci,
 * desno minimalistički underline formular s rotirajućim pečatom.
 */
export default function K4Contact() {
  return (
    <section className="border-t border-[#E5E5E5]">
      <div className="mx-auto grid w-full grid-cols-1 gap-16 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-2 lg:gap-20">
        <div>
          <K4Label>Kontakt</K4Label>
          <h2 className="mt-6 text-6xl font-normal uppercase leading-none tracking-tight text-[#121212] md:text-7xl">
            Povežimo se
          </h2>
          <p className="mt-8 max-w-md text-justify text-base leading-relaxed text-[#121212]">
            Istražite naše urede, rezervirajte obilazak ili porazgovarajmo o suradnji. Naš tim je tu
            da vam pomogne u sljedećem koraku.
          </p>

          <div className="mt-14 flex flex-col gap-10">
            <div>
              <K4Label>Nazovite nas</K4Label>
              <a
                href="tel:+38517730093"
                className={`mt-3 inline-block text-2xl tracking-tight text-[#121212] transition-colors hover:text-[#8A7262] ${K4_FOCUS}`}
              >
                +385 1 7730 093
              </a>
            </div>
            <div>
              <K4Label>Lokacija</K4Label>
              <p className="mt-3 text-2xl tracking-tight text-[#121212]">Poljačka 56, Zagreb</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col">
          <h3 className="text-xl font-normal uppercase tracking-tight text-[#121212] md:text-2xl">
            Kako vam možemo pomoći?
          </h3>
          <div className="mt-10">
            <K4ContactForm />
          </div>
          <div className="mt-12 flex justify-end lg:mt-auto lg:pt-12">
            <K4Stamp />
          </div>
        </div>
      </div>
    </section>
  );
}
