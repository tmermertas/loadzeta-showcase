import Link from "next/link";
import Nav from "./Nav";
import Footer from "./Footer";
import PageHero from "./PageHero";
import { listGuides } from "../lib/guides";
import { translations } from "../lib/translations";
import { localePath } from "../lib/locale";

// The guides list in one language. Rendered on the server, so each language's
// page ships its own text in the HTML.
export default function GuidesIndex({ lang = "en" }) {
  const t = translations[lang].guides;
  return (
    <>
      <Nav />
      <main lang={lang}>
        <PageHero title={t.heading} sub={t.sub} width="max-w-4xl" />
        <div className="mx-auto max-w-4xl px-5 pb-16 sm:px-6 sm:pb-24">
          {listGuides(lang).map((g) => (
            <Link key={g.slug} href={localePath(lang, `/guides/${g.slug}`)} className="group block border-t border-[var(--line)] py-8 sm:py-10">
              <h2 className="text-balance text-2xl font-bold leading-snug tracking-tight group-hover:text-[var(--link)] sm:text-[1.75rem]">{g.title}</h2>
              <p className="mt-3 max-w-[44em] text-pretty text-[17px] leading-relaxed text-[var(--text-muted)]">{g.description}</p>
              <span className="mt-4 block text-[15px] text-[var(--text-muted)]">{t.minRead.replace("{n}", g.readMinutes)}</span>
            </Link>
          ))}

          {/* The tool the guides keep pointing at. */}
          <Link href="/cpm-calculator" className="stage group mt-6 flex flex-col items-start gap-5 rounded-[1.75rem] p-7 sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div>
              <div className="text-2xl font-bold tracking-tight">{t.calcTitle}</div>
              <div className="mt-1.5 text-[17px] text-[var(--stage-muted)]">{t.calcBody}</div>
            </div>
            <span className="btn shrink-0">{t.calcOpen}</span>
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
