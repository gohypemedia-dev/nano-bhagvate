"use client";

import React, { useEffect } from "react";

export type SiteLanguageCode = "en" | "hi" | "ta" | "kn" | "te" | "ml";

export const SITE_LANGUAGES: {
  code: SiteLanguageCode;
  nativeLabel: string;
  englishLabel: string;
}[] = [
  { code: "en", nativeLabel: "English", englishLabel: "English" },
  { code: "hi", nativeLabel: "हिन्दी", englishLabel: "Hindi" },
  { code: "ta", nativeLabel: "தமிழ்", englishLabel: "Tamil" },
  { code: "kn", nativeLabel: "ಕನ್ನಡ", englishLabel: "Kannada" },
  { code: "te", nativeLabel: "తెలుగు", englishLabel: "Telugu" },
  { code: "ml", nativeLabel: "മലയാളം", englishLabel: "Malayalam" },
];

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: {
      translate?: {
        TranslateElement?: new (
          options: {
            pageLanguage: string;
            includedLanguages?: string;
            autoDisplay?: boolean;
          },
          elementId: string
        ) => unknown;
      };
    };
  }
}

export function getActiveTranslateCode(): SiteLanguageCode | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(/(?:^|;\s*)googtrans=\/en\/([a-z]{2})/);
  const code = match?.[1] as SiteLanguageCode | undefined;
  if (code && ["ta", "kn", "te", "ml"].includes(code)) {
    return code;
  }
  return null;
}

function setGoogTransCookie(targetCode: string | null) {
  if (typeof document === "undefined") return;
  const host = window.location.hostname;
  if (!targetCode) {
    document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
    document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=.${host}`;
    return;
  }
  const value = `/en/${targetCode}`;
  document.cookie = `googtrans=${value}; path=/`;
  if (host.includes(".")) {
    document.cookie = `googtrans=${value}; path=/; domain=.${host}`;
  }
}

export function triggerGoogleTranslate(code: "en" | "ta" | "kn" | "te" | "ml") {
  if (typeof window === "undefined") return;
  const wasTranslated = Boolean(getActiveTranslateCode());

  if (code === "en") {
    setGoogTransCookie(null);
    const select = document.querySelector<HTMLSelectElement>(".goog-te-combo");
    if (select && select.value && select.value !== "en") {
      select.value = "en";
      select.dispatchEvent(new Event("change"));
      // Reload if Google Translate mutated DOM text nodes so native English/Hindi renders cleanly
      if (wasTranslated) {
        window.location.reload();
      }
    } else if (wasTranslated) {
      window.location.reload();
    }
    return;
  }

  setGoogTransCookie(code);

  const tryApply = (attemptsLeft: number) => {
    const select = document.querySelector<HTMLSelectElement>(".goog-te-combo");
    if (select) {
      select.value = code;
      select.dispatchEvent(new Event("change"));
      return;
    }
    if (attemptsLeft > 0) {
      setTimeout(() => tryApply(attemptsLeft - 1), 250);
    } else {
      window.location.reload();
    }
  };

  tryApply(12);
}

export default function GoogleTranslateBridge() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    window.googleTranslateElementInit = () => {
      if (!window.google?.translate?.TranslateElement) return;
      const el = document.getElementById("google_translate_element");
      if (!el || el.childElementCount > 0) return;
      new window.google.translate.TranslateElement(
        {
          pageLanguage: "en",
          includedLanguages: "en,ta,kn,te,ml",
          autoDisplay: false,
        },
        "google_translate_element"
      );
    };

    if (!document.getElementById("google-translate-script")) {
      const script = document.createElement("script");
      script.id = "google-translate-script";
      script.src =
        "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      document.body.appendChild(script);
    } else if (window.google?.translate?.TranslateElement) {
      window.googleTranslateElementInit();
    }
  }, []);

  return <div id="google_translate_element" className="hidden" aria-hidden="true" />;
}
