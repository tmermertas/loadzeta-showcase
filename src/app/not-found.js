"use client";

import Link from "next/link";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import PageHero from "../components/PageHero";
import { useI18n } from "../lib/providers";
import { homeCopy } from "../lib/homeCopy";

export default function NotFound() {
  const { t, lang } = useI18n();
  const c = (homeCopy[lang] || homeCopy.en).nav;
  return (
    <>
      <Nav />
      <main className="pb-20">
        <PageHero title={t("notFound.title")} sub={t("notFound.body")} width="max-w-5xl">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4 text-[17px] font-semibold text-[var(--link)]">
            <Link href="/" className="btn">{t("notFound.back")}</Link>
            <Link href="/guides" className="py-3 hover:underline">{c.guides}</Link>
            <Link href="/tools" className="py-3 hover:underline">{c.tools}</Link>
          </div>
        </PageHero>
      </main>
      <Footer />
    </>
  );
}
