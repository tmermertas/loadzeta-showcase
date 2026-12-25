import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Nav from "./Nav";
import Footer from "./Footer";
import GuideCta from "./GuideCta";
import PageHero from "./PageHero";
import { getGuide, listGuides } from "../lib/guides";
import { guideJsonLd } from "../lib/guidePages";
import { translations } from "../lib/translations";
import { localePath, DATE_LOCALE } from "../lib/locale";

// One guide in one language, rendered on the server.
export default function GuideArticle({ slug, lang = "en" }) {
  const g = getGuide(slug, lang);
  const t = translations[lang].guides;
  const more = listGuides(lang).filter((x) => x.slug !== g.slug);
  const date = new Date(`${g.date}T00:00:00Z`).toLocaleDateString(DATE_LOCALE[lang], { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd(slug, lang)) }} />
      <Nav />
      <main lang={lang}>
        <PageHero
          width="max-w-3xl"
          title={g.title}
          sub={g.description}
          before={
            <Link href={localePath(lang, "/guides")} className="inline-flex items-center gap-1.5 py-2 text-[17px] font-semibold text-[var(--link)] hover:underline">
              <ArrowLeft size={15} /> {t.all}
            </Link>
          }
        >
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[15px] text-[var(--text-muted)]">
            <span>{t.minRead.replace("{n}", g.readMinutes)}</span>
            <span className="h-3.5 w-px bg-[var(--line)]" />
            <time dateTime={g.date}>{date}</time>
          </div>
        </PageHero>

        <article className="mx-auto max-w-3xl px-5 pb-16 sm:px-6 sm:pb-24">
          <div className="space-y-10">
            {g.sections.map((s, i) => (
              <section key={i}>
                {s.h2 && (
                  <h2 className="mb-4 text-balance text-2xl font-bold leading-snug tracking-tight sm:text-[1.9rem]">{s.h2}</h2>
                )}
                {s.p?.map((para, j) => (
                  <p
                    key={j}
                    className={`mb-4 text-[17px] leading-[1.75] ${i === 0 && j === 0 ? "text-[1.15rem] font-medium text-[var(--text)]" : "text-[var(--text-muted)]"}`}
                  >
                    {para}
                  </p>
                ))}
                {s.ul && (
                  <ul className="space-y-3 rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-5 sm:p-6">
                    {s.ul.map((item, j) => (
                      <li key={j} className="flex items-start gap-3 text-[16px] leading-relaxed text-[var(--text-muted)]">
                        <span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* calculator cross-link */}
          <Link href="/cpm-calculator" className="group mt-12 block border-y border-[var(--line)] py-6">
            <div className="text-xl font-bold tracking-tight group-hover:text-[var(--link)]">{t.calcTitle}</div>
            <div className="mt-1 text-[17px] text-[var(--text-muted)]">{t.calcBody}</div>
          </Link>

          <GuideCta />

          {/* The other guides */}
          <div className="mt-14">
            <h2 className="mb-3 text-2xl font-bold tracking-tight">{t.keepReading}</h2>
            {more.map((x) => (
              <Link key={x.slug} href={localePath(lang, `/guides/${x.slug}`)} className="group flex items-baseline justify-between gap-6 border-t border-[var(--line)] py-5">
                <span className="text-pretty text-[17px] font-semibold leading-snug group-hover:text-[var(--link)]">{x.title}</span>
                <span className="shrink-0 text-[15px] text-[var(--text-muted)]">{t.minRead.replace("{n}", x.readMinutes)}</span>
              </Link>
            ))}
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
