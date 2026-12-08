"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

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

export default function ContactForm() {
  const pathname = usePathname();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phoneNumber: "",
    message: "",
  });
  const [botcheck, setBotcheck] = useState(false);
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [tracking, setTracking] = useState<TrackingParams>({
    gclid: "",
    utm_source: "",
    utm_medium: "",
    utm_campaign: "",
  });

  // Read ad-tracking params from the URL on mount and persist them into the POST body
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setTracking({
      gclid: params.get("gclid") ?? "",
      utm_source: params.get("utm_source") ?? "",
      utm_medium: params.get("utm_medium") ?? "",
      utm_campaign: params.get("utm_campaign") ?? "",
    });
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus("Šalje se...");

    const formPayload = {
      access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY,
      name: formData.name,
      email: formData.email,
      phone: formData.phoneNumber,
      message: formData.message,
      subject: `Novi upit od ${formData.name} - Desk&Co`,
      from_name: "Desk&Co Website",
      replyto: formData.email, // User can reply directly to the person who sent the inquiry
      botcheck,
      // Attribution
      lp_slug: pathname,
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
        setStatus("✅ Poruka uspješno poslana! Javit ćemo vam se uskoro.");
        setFormData({
          name: "",
          email: "",
          phoneNumber: "",
          message: "",
        });
        window.dataLayer?.push({
          event: "generate_lead",
          form_location: pathname,
        });
      } else {
        setStatus("❌ Greška pri slanju. Molimo pokušajte ponovno.");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setStatus("❌ Greška pri slanju. Molimo pokušajte ponovno.");
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setStatus(""), 5000);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <h3 className="text-2xl font-bold text-gray-900 mb-6">Pošaljite upit</h3>

      {/* Name Field */}
      <div className="mb-4">
        <label className="block font-bold uppercase text-xs text-gray-700 mb-2">
          Ime i prezime *
        </label>
        <input
          type="text"
          name="name"
          placeholder="Vaše ime i prezime"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full px-6 py-4 border border-gray-300 bg-gray-50 rounded-[16px] focus:outline-none focus:border-gray-500 transition-colors"
        />
      </div>

      {/* Email Field */}
      <div className="mb-4">
        <label className="block font-bold uppercase text-xs text-gray-700 mb-2">
          Email *
        </label>
        <input
          type="email"
          name="email"
          placeholder="vasa.adresa@email.com"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full px-6 py-4 border border-gray-300 bg-gray-50 rounded-[16px] focus:outline-none focus:border-gray-500 transition-colors"
        />
      </div>

      {/* Phone Field */}
      <div className="mb-4">
        <label className="block font-bold uppercase text-xs text-gray-700 mb-2">
          Broj telefona *
        </label>
        <input
          type="tel"
          name="phoneNumber"
          placeholder="+385 XX XXX XXXX"
          value={formData.phoneNumber}
          onChange={handleChange}
          required
          className="w-full px-6 py-4 border border-gray-300 bg-gray-50 rounded-[16px] focus:outline-none focus:border-gray-500 transition-colors"
        />
      </div>

      {/* Message Textarea */}
      <div className="mb-6">
        <label className="block font-bold uppercase text-xs text-gray-700 mb-2">
          Poruka *
        </label>
        <textarea
          name="message"
          placeholder="Opišite svoje potrebe za uredskim prostorom..."
          value={formData.message}
          onChange={handleChange}
          required
          rows={5}
          className="w-full px-6 py-4 border border-gray-300 bg-gray-50 rounded-[16px] focus:outline-none focus:border-gray-500 transition-colors resize-none"
        ></textarea>
      </div>

      {/* Honeypot for spam protection (hidden) */}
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

      {/* Hidden attribution fields */}
      <input type="hidden" name="lp_slug" value={pathname} />
      <input type="hidden" name="gclid" value={tracking.gclid} />
      <input type="hidden" name="utm_source" value={tracking.utm_source} />
      <input type="hidden" name="utm_medium" value={tracking.utm_medium} />
      <input type="hidden" name="utm_campaign" value={tracking.utm_campaign} />

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-black text-white font-semibold py-4 rounded-full hover:bg-gray-800 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
      >
        {isSubmitting ? "Šalje se..." : "Pošaljite upit"}
      </button>

      {/* Status Message */}
      {status && (
        <p className={`text-center mt-4 text-sm font-medium ${
          status.includes("✅") ? "text-green-600" : "text-red-600"
        }`}>
          {status}
        </p>
      )}

      {/* Privacy Notice */}
      <p className="text-xs text-gray-500 text-center mt-4">
        Slanjem upita pristajete na obradu osobnih podataka u svrhu kontaktiranja.
      </p>
    </form>
  );
}
