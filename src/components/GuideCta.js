"use client";

import { track } from "@vercel/analytics";
import StoreBadges from "./StoreBadges";
import { useI18n } from "../lib/providers";

// End-of-page call to action on the guides and the free tools. Client component
// so it can carry ref/lang/theme through startUrl and report the click.
export default function GuideCta({ location = "guide", className = "mt-12" }) {
  const { t, startUrl } = useI18n();
  return (
    <div className={`rounded-[1.75rem] bg-[var(--card)] p-7 sm:p-10 ${className}`}>
      <div className="text-balance text-2xl font-bold leading-tight tracking-tight sm:text-[2rem]">{t("calc.ctaTitle")}</div>
      <p className="mt-2 text-[17px] text-[var(--text-muted)]">{t("calc.ctaBody")}</p>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <a href={startUrl} onClick={() => track("cta_click", { location })} className="btn">{t("calc.cta")}</a>
        <StoreBadges location={location} />
      </div>
    </div>
  );
}
