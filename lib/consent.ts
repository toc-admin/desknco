"use client";

/**
 * Vlastiti Consent Mode v2 sustav (bez vanjskih CMP servisa).
 * Pohrana u localStorage; gtag('consent','update') + dataLayer event na promjenu.
 */

export type ConsentPrefs = {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
};

export const CONSENT_STORAGE_KEY = "dnc-consent-v1";
export const CONSENT_OPEN_EVENT = "dnc-open-consent";

export const DEFAULT_PREFS: ConsentPrefs = {
  necessary: true,
  analytics: false,
  marketing: false,
};

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function getStoredConsent(): ConsentPrefs | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ConsentPrefs>;
    return {
      necessary: true,
      analytics: Boolean(parsed.analytics),
      marketing: Boolean(parsed.marketing),
    };
  } catch {
    return null;
  }
}

export function applyConsent(prefs: ConsentPrefs) {
  const granted = (v: boolean) => (v ? "granted" : "denied");

  window.gtag?.("consent", "update", {
    analytics_storage: granted(prefs.analytics),
    ad_storage: granted(prefs.marketing),
    ad_user_data: granted(prefs.marketing),
    ad_personalization: granted(prefs.marketing),
  });

  window.dataLayer?.push({
    event: "consent_update",
    consent_analytics: prefs.analytics,
    consent_marketing: prefs.marketing,
  });
}

export function saveConsent(prefs: ConsentPrefs) {
  window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(prefs));
  applyConsent(prefs);
}

/** Otvori postavke kolačića bilo gdje na stranici (npr. link u footeru). */
export function openConsentSettings() {
  window.dispatchEvent(new Event(CONSENT_OPEN_EVENT));
}
