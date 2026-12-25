// The opening of an inner page: a title, a line under it, and whatever the page
// adds (a back link in `before`, meta or actions as children). `width` matches
// the page's content column so the two share a left edge. No client code, so it
// renders in server components too.
export default function PageHero({ title, sub, before, children, width = "max-w-3xl" }) {
  return (
    <section className={`mx-auto ${width} px-5 pb-10 pt-14 sm:px-6 sm:pb-14 sm:pt-24`}>
      {before && <div className="mb-6">{before}</div>}
      <h1 className="max-w-[18em] text-balance text-[2.35rem] font-bold leading-[1.04] tracking-[-0.036em] sm:text-[3.5rem]">{title}</h1>
      {sub && <p className="mt-5 max-w-2xl text-pretty text-[19px] leading-relaxed text-[var(--text-muted)] sm:text-[21px]">{sub}</p>}
      {children && <div className="mt-7">{children}</div>}
    </section>
  );
}
