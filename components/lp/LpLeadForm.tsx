"use client";

import { useEffect, useState } from "react";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

type TrackingParams = {
  gclid: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
};

type LpLeadFormProps = {
  lpSlug: string;
  interestOptions: string[];
  defaultInterest: string;
  title?: string;
};

/**
 * Kompaktna lead forma za Ads landing stranice — isti Web3Forms obrazac kao
 * ContactForm (access key, botcheck honeypot, gclid/utm/lp_slug atribucija,
 * dataLayer generate_lead), ali kraća i s per-LP interesom.
 */
export default function LpLeadForm({
  lpSlug,
  interestOptions,
  defaultInterest,
  title = "Pošaljite upit — odgovaramo isti radni dan",
}: LpLeadFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const [interest, setInterest] = useState(defaultInterest);
  const [botcheck, setBotcheck] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [tracking, setTracking] = useState<TrackingParams>({
    gclid: "",
    utm_source: "",
    utm_medium: "",
    utm_campaign: "",
  });

  // Ad-tracking parametri iz URL-a — čitaju se na mountu i šalju u POST body
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setTracking({
      gclid: params.get("gclid") ?? "",
      utm_source: params.get("utm_source") ?? "",
      utm_medium: params.get("utm_medium") ?? "",
      utm_campaign: params.get("utm_campaign") ?? "",
    });
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formPayload = {
      access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      interest,
      subject: `Ads upit (${lpSlug}) — Desk&Co`,
      from_name: "Desk&Co Ads LP",
      replyto: formData.email,
      botcheck,
      // Atribucija
      lp_slug: lpSlug,
      gclid: tracking.gclid,
      utm_source: tracking.utm_source,
      utm_medium: tracking.utm_medium,
      utm_campaign: tracking.utm_campaign,
    };

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formPayload),
      });

      const result = await response.json();

      if (result.success) {
        setStatus("success");
        setFormData({ name: "", email: "", phone: "" });
        window.dataLayer?.push({
          event: "generate_lead",
          form_location: lpSlug,
        });
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClasses =
    "w-full px-4 py-3 border border-gray-300 bg-gray-50 rounded-xl text-sm focus:outline-none focus:border-gray-500 transition-colors";

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <h2 className="text-lg font-bold text-gray-900 mb-4 leading-snug">
        {title}
      </h2>

      <div className="space-y-3">
        <div>
          <label htmlFor="lp-name" className="sr-only">
            Ime i prezime
          </label>
          <input
            id="lp-name"
            type="text"
            name="name"
            placeholder="Ime i prezime *"
            value={formData.name}
            onChange={handleChange}
            required
            autoComplete="name"
            className={inputClasses}
          />
        </div>

        <div>
          <label htmlFor="lp-email" className="sr-only">
            Email
          </label>
          <input
            id="lp-email"
            type="email"
            name="email"
            placeholder="Email *"
            value={formData.email}
            onChange={handleChange}
            required
            autoComplete="email"
            className={inputClasses}
          />
        </div>

        <div>
          <label htmlFor="lp-phone" className="sr-only">
            Telefon
          </label>
          <input
            id="lp-phone"
            type="tel"
            name="phone"
            placeholder="Telefon"
            value={formData.phone}
            onChange={handleChange}
            autoComplete="tel"
            className={inputClasses}
          />
        </div>

        <div>
          <label htmlFor="lp-interest" className="sr-only">
            Što vas zanima?
          </label>
          <select
            id="lp-interest"
            name="interest"
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            className={`${inputClasses} appearance-none bg-white`}
          >
            {interestOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Honeypot za zaštitu od spama (skriveno) */}
      <input
        type="checkbox"
        name="botcheck"
        checked={botcheck}
        onChange={(e) => setBotcheck(e.target.checked)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        style={{ display: "none" }}
      />

      {/* Skrivena atribucijska polja */}
      <input type="hidden" name="lp_slug" value={lpSlug} />
      <input type="hidden" name="gclid" value={tracking.gclid} />
      <input type="hidden" name="utm_source" value={tracking.utm_source} />
      <input type="hidden" name="utm_medium" value={tracking.utm_medium} />
      <input type="hidden" name="utm_campaign" value={tracking.utm_campaign} />

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-4 w-full bg-cta-color text-white rounded-full py-4 font-semibold active:scale-[0.98] transition-transform hover:brightness-95 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isSubmitting ? "Šalje se..." : "Pošaljite upit →"}
      </button>

      {status === "success" && (
        <p className="text-center mt-3 text-sm font-semibold text-green-700">
          Hvala! Javljamo se isti radni dan.
        </p>
      )}
      {status === "error" && (
        <p className="text-center mt-3 text-sm font-medium text-red-600">
          Greška pri slanju. Pokušajte ponovno ili nas nazovite.
        </p>
      )}

      <p className="text-[11px] text-gray-500 text-center mt-3">
        Slanjem upita pristajete na obradu osobnih podataka u svrhu
        kontaktiranja.
      </p>
    </form>
  );
}
