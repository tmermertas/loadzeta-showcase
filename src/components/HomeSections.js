"use client";

import { useState } from "react";
import Link from "next/link";
import { track } from "@vercel/analytics";
import { ChevronDown } from "lucide-react";
import Nav from "./Nav";
import Footer from "./Footer";
import { TOOLS } from "./ToolsHub";
import Film from "./home/Film";
import RoleCalc from "./home/RoleCalc";
import Journey from "./home/Journey";
import Statement from "./home/Statement";
import { Pad, Phone } from "./home/Phone";
import { homeCopy } from "../lib/homeCopy";
import { useI18n } from "../lib/providers";
import ipadHome from "../assets/screens/ipad-home.webp";
import home from "../assets/screens/home.webp";
import homeDark from "../assets/screens/home-dark.webp";
import expenses from "../assets/screens/expenses.webp";
import widget from "../assets/screens/widget-home.webp";
import android from "../assets/screens/android-home.webp";
import "./home/home.css";

const SAMPLE_PDF = "/load-zeta-sample-settlement.pdf";

function Start({ location, label }) {
  const { startUrl } = useI18n();
  return <a className="btn" href={startUrl} onClick={() => track("cta_click", { location })}>{label}</a>;
}

function Night({ copy }) {
  const [night, setNight] = useState(true);
  return (
    <section className={`night ${night ? "on" : "off"}`}>
      <div className="w ng">
        <div>
          <h2>{copy.title}</h2>
          <p className="lead mut sub">{copy.body}</p>
          <div className="seg">
            <button type="button" className={night ? "" : "on"} aria-pressed={!night} onClick={() => setNight(false)}>{copy.day}</button>
            <button type="button" className={night ? "on" : ""} aria-pressed={night} onClick={() => setNight(true)}>{copy.night}</button>
          </div>
        </div>
        {night ? <Phone key="n" src={homeDark} alt={copy.nightAlt} /> : <Phone key="d" src={home} alt={copy.dayAlt} eager />}
      </div>
    </section>
  );
}

function Compare({ copy }) {
  return (
    <section className="sec flat">
      <div className="w">
        <h2>{copy.title}</h2>
        <p className="lead mut sub">{copy.sub}</p>
        <div className="scroll" tabIndex={0} role="region" aria-label={copy.title}>
          <table className="cmp">
            <thead><tr>{copy.head.map((h, i) => <th key={h} scope="col" className={i === 1 ? "us" : ""} style={{ width: ["20%", "30%", "25%", "25%"][i] }}>{h}</th>)}</tr></thead>
            <tbody>{copy.rows.map(([name, us, sheet, book]) => <tr key={name}><th scope="row">{name}</th><td className="us">{us}</td><td>{sheet}</td><td>{book}</td></tr>)}</tbody>
          </table>
        </div>
        <p className="mut after">{copy.note}</p>
      </div>
    </section>
  );
}

// Shared landing composition - rendered at "/" (EN) and "/tr|/es|/ru".
export default function HomeSections() {
  const { t, lang } = useI18n();
  const c = homeCopy[lang] || homeCopy.en;

  return (
    <>
      <Nav />
      <main className="lz" id="top">
        <section className="hero">
          <div className="w">
            <div className="hg">
              <h1>{c.hero.title}</h1>
              <div className="hi">
                <p className="lead mut">{c.hero.sub}</p>
                <Start location="hero" label={c.start} />
                <p className="mut small">{c.hero.note}</p>
              </div>
            </div>
            <div className="hs">
              <Pad src={ipadHome} alt={c.hero.padAlt} sizes="(max-width: 640px) 1px, (max-width: 1200px) 85vw, 1000px" eager />
              <Film copy={c.hero} />
            </div>
          </div>
        </section>

        <RoleCalc copy={c.role} />
        <Journey copy={c.trip} />

        <section className="sec flat" id="sample">
          <div className="w pdf">
            <Statement />
            <div>
              <h2>{c.pdf.title}</h2>
              <p className="lead mut sub">{c.pdf.body}</p>
              <a className="btn" href={SAMPLE_PDF} target="_blank" rel="noopener" onClick={() => track("sample_pdf_open")}>{c.pdf.open}</a>
              <p className="mut small after">{c.pdf.note}</p>
            </div>
          </div>
        </section>

        <Night copy={c.night} />

        <section className="sec" id="tools">
          <div className="w cpm">
            <Phone src={expenses} alt={c.cost.alt} />
            <div>
              <h2>{c.cost.title}</h2>
              <p className="lead mut sub">{c.cost.body}</p>
              <p className="free">{c.cost.free}</p>
              {TOOLS.map((x) => <Link key={x.href} className="tool" href={x.href}>{t(x.title)}<span>{c.cost.open}</span></Link>)}
            </div>
          </div>
        </section>

        <Compare copy={c.compare} />

        <section className="sec flat" id="features">
          <div className="w">
            <h2>{c.facts.title}</h2>
            <dl className="facts">{c.facts.items.map(([name, body]) => <div key={name}><dt>{name}</dt><dd>{body}</dd></div>)}</dl>
          </div>
        </section>

        <section className="sec flat" id="devices">
          <div className="w">
            <h2>{c.devices.title}</h2>
            <div className="dev">
              <div className="dc"><h3>iPhone</h3><p>{c.devices.iphone}</p><Phone src={widget} alt={c.devices.iphoneAlt} sizes="264px" /></div>
              <div className="dc"><h3>Android</h3><p>{c.devices.android}</p><Phone src={android} alt={c.devices.androidAlt} sizes="264px" android /></div>
              <div className="dc"><h3>{c.devices.web}</h3><p>{c.devices.webBody}</p><Pad src={ipadHome} alt={c.devices.webAlt} sizes="640px" /></div>
            </div>
          </div>
        </section>

        <section className="sec flat" id="pricing">
          <div className="w">
            <div className="price">
              <div>
                <h2>{c.price.title}</h2>
                <p className="amount num"><span className="big">{t("pricing.price")}</span> <span className="lead mut">{c.price.unit}</span></p>
                <p className="mut">{c.price.note}</p>
                <Start location="pricing" label={c.start} />
              </div>
              <ul>{c.price.items.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>
        </section>

        <section className="sec flat" id="faq">
          <div className="w faq">
            <h2>{c.faqTitle}</h2>
            <div>
              {t("faq.items").map((item, i) => (
                <details key={item.q} open={i === 0} onToggle={(e) => { if (e.currentTarget.open && i > 0) track("faq_open", { q: i }); }}>
                  <summary>{item.q}<ChevronDown size={20} aria-hidden="true" /></summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
