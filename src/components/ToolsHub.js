"use client";

import Link from "next/link";
import PageHero from "./PageHero";
import GuideCta from "./GuideCta";
import { useI18n } from "../lib/providers";

// Every free calculator: the /tools page, the home page and the footer read it.
export const TOOLS = [
  { href: "/load-profit-calculator", title: "tools.loadTitle", body: "tools.loadBody" },
  { href: "/cpm-calculator", title: "calc.title", body: "calc.sub" },
  { href: "/driver-pay-calculator", title: "tools.payTitle", body: "tools.payBody" },
  { href: "/detention-pay-calculator", title: "tools.detTitle", body: "tools.detBody" },
];

export default function ToolsHub() {
  const { t } = useI18n();
  return (
    <>
      <PageHero title={t("tools.hubTitle")} sub={t("tools.hubSub")} width="max-w-5xl" />
      <section className="mx-auto max-w-5xl px-5 pb-16 sm:px-6 sm:pb-24">
        <div className="grid gap-4 sm:grid-cols-2">
          {TOOLS.map((x) => (
            <Link key={x.href} href={x.href} className="group flex flex-col rounded-[1.75rem] bg-[var(--card)] p-7 sm:p-9">
              <h2 className="text-balance text-2xl font-bold leading-tight tracking-tight">{t(x.title)}</h2>
              <p className="mt-3 flex-1 text-pretty text-[17px] leading-relaxed text-[var(--text-muted)]">{t(x.body)}</p>
              <span className="mt-6 text-[17px] font-semibold text-[var(--link)] group-hover:underline">{t("tools.open")}</span>
            </Link>
          ))}
        </div>
        <GuideCta location="tools" className="mt-4" />
      </section>
    </>
  );
}
