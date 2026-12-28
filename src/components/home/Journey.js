"use client";

import { useEffect, useRef, useState } from "react";
import { DocIcon, Phone } from "./Phone";
import detail from "../../assets/screens/load-detail.webp";
import week from "../../assets/screens/week-open.webp";
import owed from "../../assets/screens/outstanding.webp";

const SHOTS = [null, detail, week, owed];

function Chat() {
  const rows = [["Load #", "BH-3312460"], ["Broker", "Bluehollow Freight"], ["Pickup", "Atlanta, GA"], ["Delivery", "Dallas, TX"], ["Miles", "780"], ["Rate", "$2,850.00"]];
  return (
    <div className="view chat" lang="en">
      <div className="msg me"><DocIcon width={26} /><div><b>BH-3312460.pdf</b><br />Rate confirmation</div></div>
      <div className="msg bot">
        <b>Rate confirmation read</b>
        <dl>{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        <p>Save this load?</p>
      </div>
      <div className="ib"><span>Save</span><span>Cancel</span></div>
    </div>
  );
}

// One load from rate con to payday. From tablet width up, the phone stays in
// place while the steps scroll by and the truck line runs from Atlanta to
// Dallas; on a phone every step simply carries its own picture.
export default function Journey({ copy }) {
  const root = useRef(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const el = root.current;
    const list = el.querySelector(".steps");
    const steps = [...list.children].filter((c) => c.classList.contains("st"));
    let frame = 0;
    const measure = () => {
      frame = 0;
      const line = window.innerHeight * 0.45;
      const box = list.getBoundingClientRect();
      const last = steps[steps.length - 1].getBoundingClientRect().top - box.top;
      const p = Math.max(0, Math.min(last, line - box.top)) / box.height;
      el.style.setProperty("--p", p.toFixed(4));
      // The drive itself: picked up at the second step, delivered at the third.
      el.style.setProperty("--r", Math.max(0, Math.min(1, (p - 0.25) / 0.25)).toFixed(4));
      let n = 0;
      steps.forEach((s, i) => { if (s.getBoundingClientRect().top < line) n = i; });
      setStep(n);
    };
    const ask = () => { if (!frame) frame = requestAnimationFrame(measure); };
    ask();
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", ask); window.removeEventListener("resize", ask); };
  }, []);

  const picture = (i, alt) => (i === 0 ? <Chat /> : <Phone src={SHOTS[i]} alt={alt} sizes="(max-width: 640px) 236px, 340px" />);
  return (
    <section className="sec" id="how">
      <div className="w">
        <h2>{copy.title}</h2>
        <p className="lead mut sub">{copy.sub}</p>
        <div className="trip" ref={root}>
          <div className="steps">
            <div className="prog" />
            {copy.steps.map((s, i) => (
              <div className="st" key={s.when}>
                <div className={`dot${i <= step ? "" : " off"}`} />
                <div>
                  <p className="when">{s.when}</p>
                  <h3>{s.title}</h3>
                  <p className="mut">{s.body}</p>
                  {s.fig && <><p className="fig num">{s.fig}</p><p className="mut figl">{s.figl}</p></>}
                </div>
                <div className="inline">{i === 0 ? picture(0) : <div className="view">{picture(i, s.alt)}</div>}</div>
              </div>
            ))}
          </div>
          <div className="pin">
            <div className="road" aria-hidden="true"><span>Atlanta</span><div><i /><u /></div><span>Dallas</span></div>
            <div className="scenes">
              {copy.steps.map((s, i) => <div key={s.when} className={i === step ? "on" : ""} aria-hidden={i !== step}>{picture(i, s.alt)}</div>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
