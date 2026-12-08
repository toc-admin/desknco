"use client";

import { useEffect } from "react";

const CALENDLY_SCRIPT_SRC =
  "https://assets.calendly.com/assets/external/widget.js";

const CALENDLY_URL =
  "https://calendly.com/recepcija-desknco/30min?hide_gdpr_banner=1&hide_landing_page_details=1&primary_color=000000";

const CalendlyEmbed = () => {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = CALENDLY_SCRIPT_SRC;
    script.async = true;
    document.body.appendChild(script);

    const handleMessage = (e: MessageEvent) => {
      const data = e.data as { event?: string } | null | undefined;
      if (data?.event === "calendly.event_scheduled") {
        const w = window as unknown as {
          dataLayer?: Array<Record<string, unknown>>;
        };
        w.dataLayer?.push({ event: "tour_booked" });
      }
    };
    window.addEventListener("message", handleMessage);

    return () => {
      window.removeEventListener("message", handleMessage);
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return (
    <div
      className="calendly-inline-widget rounded-2xl overflow-hidden bg-white"
      data-url={CALENDLY_URL}
      style={{ minWidth: "320px", height: "700px" }}
    />
  );
};

export default CalendlyEmbed;
