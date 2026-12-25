"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { track } from "@vercel/analytics";
import { Moon, Sun, Menu, X } from "lucide-react";
import Logo from "./Logo";
import { TOOLS } from "./ToolsHub";
import { useI18n } from "../lib/providers";
import { homeCopy } from "../lib/homeCopy";
import { localePath, splitLangPath } from "../lib/locale";

const TOOL_PATHS = ["/tools", ...TOOLS.map((x) => x.href)];

// The glass bar at the top of every page. Below 1000px the links, the language
// and the theme move into the menu.
export default function Nav() {
  const { t, theme, toggleTheme, lang, setLang, langs, mounted, appUrl, startUrl, loginUrl, onPhone } = useI18n();
  const c = (homeCopy[lang] || homeCopy.en).nav;
  const [open, setOpen] = useState(false);
  const root = useRef(null);
  const pathname = usePathname();
  const { rest } = splitLangPath(pathname);
  const isHome = rest === "/";
  // Section links lead to the home page in the visitor's language.
  const anchor = (a) => (isHome ? a : `${localePath(lang, "/")}${a}`);

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => { if (!root.current?.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("pointerdown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open]);

  const links = [
    { href: anchor("#how"), label: c.how },
    { href: "/tools", label: c.tools, on: TOOL_PATHS.includes(pathname) },
    { href: localePath(lang, "/guides"), label: c.guides, on: rest.startsWith("/guides") },
    { href: anchor("#pricing"), label: c.pricing },
    { href: anchor("#faq"), label: c.questions },
  ];
  const items = links.map((l) => (
    <Link key={l.label} href={l.href} aria-current={l.on ? "page" : undefined} onClick={() => setOpen(false)}>{l.label}</Link>
  ));
  const language = (
    <select aria-label={t("footer.language")} value={lang} onChange={(e) => setLang(e.target.value)}>
      {langs.map((l) => <option key={l.code} value={l.code}>{l.label}</option>)}
    </select>
  );
  const themeButton = (
    <button type="button" className="round" onClick={toggleTheme} aria-label={c.theme}>
      {mounted && theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );

  return (
    <header className="bar-top" ref={root}>
      <div>
        <Link href={isHome ? "#top" : localePath(lang, "/")} aria-label="LoadZeta" className="home"><Logo /></Link>
        <nav className="wide" aria-label={c.menu}>{items}</nav>
        <div className="wide">
          {language}
          {themeButton}
          <a href={loginUrl} onClick={() => track("login_click", { location: "nav" })}>{c.login}</a>
        </div>
        <a className="btn sm" data-lang={lang} href={startUrl} onClick={() => track("cta_click", { location: "nav" })}>{c.start}</a>
        <button type="button" className="round menu" aria-label={c.menu} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open && (
        <nav className="drop" aria-label={c.menu}>
          {items}
          <a href={loginUrl} onClick={() => track("login_click", { location: "nav_mobile" })}>{c.login}</a>
          {onPhone && <a href={appUrl} onClick={() => track("web_version_click")}>{c.web}</a>}
          <div className="set">{language}{themeButton}</div>
        </nav>
      )}
    </header>
  );
}
