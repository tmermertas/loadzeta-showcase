"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";
import { track } from "@vercel/analytics";
import { translations, LANGS, APP_URL, APP_STORE_URL, GOOGLE_PLAY_URL } from "./translations";
import { localePath, splitLangPath, isLocalizedRoute } from "./locale";

const Ctx = createContext(null);

// The language a URL states: its prefix (/tr, /es, /ru), or English for an
// unprefixed page whose content is rendered per language (/guides) - there the
// HTML is English, so the chrome around it must be too. null = the URL does
// not say (the home page, the calculator): follow the visitor's choice.
function pathLangOf(pathname) {
  const { lang, rest } = splitLangPath(pathname || "/");
  if (lang) return lang;
  return isLocalizedRoute(rest) ? "en" : null;
}

function detectLang() {
  if (typeof window === "undefined") return "en";
  const stored = localStorage.getItem("lz_lang");
  if (stored && translations[stored]) return stored;
  const nav = (navigator.language || "en").slice(0, 2);
  return translations[nav] ? nav : "en";
}

// The store for this device, or null on a computer. iPadOS Safari calls itself
// a Mac; the touch points tell it apart.
function detectStore() {
  const ua = navigator.userAgent;
  if (/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return APP_STORE_URL;
  if (/Android/.test(ua)) return GOOGLE_PLAY_URL;
  return null;
}

export function Providers({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const pathLang = pathLangOf(pathname);
  // Path language wins at first render so /tr etc. prerender translated HTML.
  const [lang, setLangState] = useState(pathLang || "en");
  const [theme, setThemeState] = useState("light");
  const [mounted, setMounted] = useState(false);
  const [refCode, setRefCode] = useState(null);
  const [linkSrc, setLinkSrc] = useState(null);
  const [storeUrl, setStoreUrl] = useState(null);

  useEffect(() => {
    if (pathLang) {
      // URL is explicit intent - persist it so navigation keeps the language.
      try { localStorage.setItem("lz_lang", pathLang); } catch {}
      setLangState(pathLang);
    } else {
      setLangState(detectLang());
    }
    // Theme is applied pre-hydration by the inline script in layout; read it back.
    const isDark = document.documentElement.classList.contains("dark");
    setThemeState(isDark ? "dark" : "light");
    // Referral passthrough: keep ?ref= so signup on loadzeta.app credits the referrer.
    try {
      const fromUrl = new URLSearchParams(window.location.search).get("ref");
      if (fromUrl) localStorage.setItem("lz_ref", fromUrl);
      setRefCode(fromUrl || localStorage.getItem("lz_ref"));
      // Our own link codes (?src=fb-group): the sign-up on loadzeta.app stores
      // which of our posts the driver came from. Same rule as the app's
      // signupSource.js; anything else in the address is ignored.
      const src = (new URLSearchParams(window.location.search).get("src") || "").trim().toLowerCase();
      if (/^[a-z0-9_-]{1,32}$/.test(src)) localStorage.setItem("lz_src", src);
      setLinkSrc(localStorage.getItem("lz_src"));
    } catch {}
    setStoreUrl(detectStore());
    setMounted(true);
  }, [pathLang]);

  const setLang = useCallback((code) => {
    setLangState(code);
    try { localStorage.setItem("lz_lang", code); } catch {}
    try { document.documentElement.lang = code; } catch {}
    track("lang_change", { to: code });
    // On a page rendered per language, the other language is another URL.
    const { rest } = splitLangPath(pathname || "/");
    if (isLocalizedRoute(rest)) {
      const target = localePath(code, rest);
      if (target !== pathname) router.push(target);
    }
  }, [pathname, router]);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      const root = document.documentElement;
      root.classList.toggle("dark", next === "dark");
      try { localStorage.setItem("lz_theme", next); } catch {}
      track("theme_change", { to: next });
      return next;
    });
  }, []);

  // Nested-key translator: t("calc.title"). Falls back to English, then the key.
  const t = useCallback(
    (path) => {
      const dig = (obj) => path.split(".").reduce((o, k) => (o == null ? undefined : o[k]), obj);
      const val = dig(translations[lang]);
      if (val !== undefined) return val;
      const en = dig(translations.en);
      return en !== undefined ? en : path;
    },
    [lang]
  );

  // Every link to the web app goes through this so the visitor's context survives the
  // .com → .app hop (different origins, no shared storage): referral code, link code,
  // current language, and current theme. The app reads these at startup.
  const appUrl = (() => {
    const params = new URLSearchParams();
    if (refCode) params.set("ref", refCode);
    if (linkSrc) params.set("src", linkSrc);
    params.set("lang", lang);
    params.set("theme", theme);
    return `${APP_URL}/?${params.toString()}`;
  })();

  // Phones and tablets go to the app's store page, which shows "Open" when the
  // app is installed. An invited visitor signs up on the web: the stores drop
  // the referral code, and the friend would lose the reward.
  const loginUrl = storeUrl || appUrl;
  const startUrl = refCode ? appUrl : loginUrl;

  return (
    <Ctx.Provider value={{ lang, setLang, theme, toggleTheme, t, mounted, langs: LANGS, appUrl, startUrl, loginUrl, onPhone: !!storeUrl }}>
      {children}
    </Ctx.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useI18n must be used within <Providers>");
  return ctx;
}
