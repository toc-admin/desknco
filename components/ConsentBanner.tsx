"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { route } from "@/content/routes";
import {
  CONSENT_OPEN_EVENT,
  DEFAULT_PREFS,
  applyConsent,
  getStoredConsent,
  saveConsent,
  type ConsentPrefs,
} from "@/lib/consent";

/**
 * Vlastiti cookie banner u editorial stilu stranice.
 * Prikazuje se dok korisnik ne odluči; granularne postavke na zahtjev.
 */
const ConsentBanner = () => {
  const [visible, setVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [prefs, setPrefs] = useState<ConsentPrefs>(DEFAULT_PREFS);

  useEffect(() => {
    const stored = getStoredConsent();
    if (stored) {
      applyConsent(stored);
      setPrefs(stored);
    } else {
      setVisible(true);
    }

    const reopen = () => {
      setPrefs(getStoredConsent() ?? DEFAULT_PREFS);
      setShowSettings(true);
      setVisible(true);
    };
    window.addEventListener(CONSENT_OPEN_EVENT, reopen);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, reopen);
  }, []);

  if (!visible) return null;

  const decide = (next: ConsentPrefs) => {
    saveConsent(next);
    setVisible(false);
    setShowSettings(false);
  };

  return (
    <div
      role="dialog"
      aria-label="Postavke kolačića"
      aria-live="polite"
      className="fixed inset-x-0 bottom-0 z-[9998] p-4 sm:p-6"
    >
      <div className="mx-auto w-full max-w-xl bg-[#0F1216] text-white rounded-2xl shadow-2xl shadow-black/40 border border-white/10 p-6">
        {!showSettings ? (
          <>
            <p className="text-sm leading-relaxed text-white/80">
              Koristimo kolačiće za analitiku i mjerenje oglašavanja kako bismo
              poboljšali stranicu. Nužni kolačići uvijek su aktivni.{" "}
              <Link
                href={route("cookies")}
                className="underline underline-offset-4 decoration-white/30 hover:decoration-white"
              >
                Politika kolačića
              </Link>
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                onClick={() =>
                  decide({ necessary: true, analytics: true, marketing: true })
                }
                className="bg-white text-black rounded-full px-6 py-3 text-sm font-semibold hover:bg-gray-100 active:scale-[0.98] transition-all"
              >
                Prihvati sve
              </button>
              <button
                onClick={() =>
                  decide({ necessary: true, analytics: false, marketing: false })
                }
                className="border border-white/30 text-white rounded-full px-6 py-3 text-sm font-medium hover:bg-white/10 active:scale-[0.98] transition-all"
              >
                Odbij nenužne
              </button>
              <button
                onClick={() => setShowSettings(true)}
                className="text-white/60 hover:text-white text-sm font-medium underline underline-offset-4 decoration-white/20 transition-colors"
              >
                Postavke
              </button>
            </div>
          </>
        ) : (
          <>
            <p className="text-sm font-semibold mb-4">Postavke kolačića</p>
            <div className="space-y-4">
              <label className="flex items-start justify-between gap-4 opacity-60">
                <span>
                  <span className="block text-sm font-medium">Nužni</span>
                  <span className="block text-xs text-white/60 mt-0.5">
                    Osnovno funkcioniranje stranice — uvijek aktivni.
                  </span>
                </span>
                <input type="checkbox" checked disabled className="mt-1 h-4 w-4" />
              </label>

              <label className="flex items-start justify-between gap-4 cursor-pointer">
                <span>
                  <span className="block text-sm font-medium">Analitika</span>
                  <span className="block text-xs text-white/60 mt-0.5">
                    Anonimna mjerenja posjeta (Google Analytics).
                  </span>
                </span>
                <input
                  type="checkbox"
                  checked={prefs.analytics}
                  onChange={(e) =>
                    setPrefs((p) => ({ ...p, analytics: e.target.checked }))
                  }
                  className="mt-1 h-4 w-4 accent-white"
                />
              </label>

              <label className="flex items-start justify-between gap-4 cursor-pointer">
                <span>
                  <span className="block text-sm font-medium">Marketing</span>
                  <span className="block text-xs text-white/60 mt-0.5">
                    Mjerenje učinka oglasa (Google Ads).
                  </span>
                </span>
                <input
                  type="checkbox"
                  checked={prefs.marketing}
                  onChange={(e) =>
                    setPrefs((p) => ({ ...p, marketing: e.target.checked }))
                  }
                  className="mt-1 h-4 w-4 accent-white"
                />
              </label>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                onClick={() => decide({ ...prefs, necessary: true })}
                className="bg-white text-black rounded-full px-6 py-3 text-sm font-semibold hover:bg-gray-100 active:scale-[0.98] transition-all"
              >
                Spremi odabir
              </button>
              <button
                onClick={() =>
                  decide({ necessary: true, analytics: true, marketing: true })
                }
                className="border border-white/30 text-white rounded-full px-6 py-3 text-sm font-medium hover:bg-white/10 active:scale-[0.98] transition-all"
              >
                Prihvati sve
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ConsentBanner;
