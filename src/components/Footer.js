"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { track } from "@vercel/analytics";
import Logo from "./Logo";
import StoreBadges from "./StoreBadges";
import SocialLinks from "./SocialLinks";
import { TOOLS } from "./ToolsHub";
import { useI18n } from "../lib/providers";
import { homeCopy } from "../lib/homeCopy";
import { APP_URL } from "../lib/translations";
import { localePath, splitLangPath } from "../lib/locale";

const SUPPORT_EMAIL = "support@loadzeta.com";

// The closing call to action, the site map and the legal line.
export default function Footer() {
  const { t, lang, setLang, langs, startUrl } = useI18n();
  const c = homeCopy[lang] || homeCopy.en;
  const isHome = splitLangPath(usePathname()).rest === "/";
  const anchor = (a) => (isHome ? a : `${localePath(lang, "/")}${a}`);

  const columns = [
    [t("footer.product"), [
      [anchor("#how"), c.nav.how],
      [anchor("#pricing"), c.nav.pricing],
      [anchor("#faq"), c.nav.questions],
      [localePath(lang, "/careers"), t("footer.careers")],
    ]],
    [t("footer.resources"), [
      [localePath(lang, "/guides"), c.nav.guides],
      ...TOOLS.map((x) => [x.href, t(x.title)]),
    ]],
    [t("footer.legal"), [
      [`${APP_URL}/terms.html`, t("footer.terms")],
      [`${APP_URL}/privacy.html`, t("footer.privacy")],
      [`${APP_URL}/refund-policy.html`, t("footer.refund")],
    ]],
  ];

  return (
    <footer className="foot">
      <div>
        <h2>{c.footTitle}</h2>
        <div className="go">
          <a className="btn" href={startUrl} onClick={() => track("cta_click", { location: "footer" })}>{c.start}</a>
          <StoreBadges location="footer_cta" />
        </div>

        <div className="map">
          <div>
            <Logo />
            <p className="dim mt-5">{t("footer.supportBody")}</p>
            <a className="mail" href={`mailto:${SUPPORT_EMAIL}`} onClick={() => track("support_email_click")}>{SUPPORT_EMAIL}</a>
            <div className="mt-4"><SocialLinks label={t("footer.follow")} /></div>
          </div>
          {columns.map(([title, links]) => (
            <div key={title}>
              <b>{title}</b>
              <ul>
                {links.map(([href, label]) => (
                  <li key={href}>
                    {href.startsWith("http")
                      ? <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
                      : <Link href={href}>{label}</Link>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="end">
          <span>© {new Date().getFullYear()} Load Zeta. {t("footer.rights")}</span>
          <span>{t("footer.paddle")}</span>
          <span>{t("footer.compliance")}</span>
          <div className="-mx-2.5" role="group" aria-label={t("footer.language")}>
            {langs.map((l) => <button key={l.code} type="button" aria-pressed={lang === l.code} onClick={() => setLang(l.code)}>{l.label}</button>)}
          </div>
        </div>
      </div>
    </footer>
  );
}
