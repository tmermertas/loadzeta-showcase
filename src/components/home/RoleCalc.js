"use client";

import { useRef, useState } from "react";
import { track } from "@vercel/analytics";

const usd = (n, digits) => `$${n.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits })}`;

function Slider({ id, label, shown, value, onChange, min, max, step }) {
  return (
    <div>
      <label className="row" htmlFor={id}><span>{label}</span><b className="num">{shown}</b></label>
      <input id={id} type="range" min={min} max={max} step={step} value={value} aria-valuetext={shown} onChange={(e) => onChange(Number(e.target.value))} />
    </div>
  );
}

// "Which one are you?" - the choice sets the usual pay deal of each kind of
// driver, and what the app does for them.
export default function RoleCalc({ copy }) {
  const [role, setRole] = useState("owner");
  const [mode, setMode] = useState("percent");
  const [gross, setGross] = useState(2850);
  const [miles, setMiles] = useState(780);
  const [share, setShare] = useState(88);
  const [cents, setCents] = useState(65);
  const used = useRef(false);
  const edit = (setter) => (v) => {
    if (!used.current) { used.current = true; track("calc_used", { tool: "home" }); }
    setter(v);
  };
  const pick = (next) => {
    track("role_pick", { role: next });
    setRole(next);
    setMode(next === "owner" ? "percent" : "mile");
    setShare(next === "owner" ? 88 : 30);
  };

  const pay = mode === "percent" ? (gross * share) / 100 : (miles * cents) / 100;
  const part = Math.round((pay / gross) * 100);

  return (
    <section className="sec" id="role">
      <div className="w">
        <h2>{copy.title}</h2>
        <p className="lead mut sub">{copy.sub}</p>
        <div className="who">
          {[["company", copy.company, copy.companySub], ["owner", copy.owner, copy.ownerSub]].map(([id, name, sub]) => (
            <button key={id} type="button" className={role === id ? "on" : ""} aria-pressed={role === id} onClick={() => pick(id)}><b>{name}</b>{sub}</button>
          ))}
        </div>
        <div className="calc">
          <div className="ci">
            <div className="seg">
              {[["percent", copy.percent], ["mile", copy.perMile]].map(([id, name]) => (
                <button key={id} type="button" className={mode === id ? "on" : ""} aria-pressed={mode === id} onClick={() => setMode(id)}>{name}</button>
              ))}
            </div>
            <Slider id="rc-gross" label={copy.loadPays} shown={usd(gross, 0)} value={gross} onChange={edit(setGross)} min={400} max={9000} step={50} />
            <Slider id="rc-miles" label={copy.miles} shown={miles.toLocaleString("en-US")} value={miles} onChange={edit(setMiles)} min={50} max={3000} step={10} />
            {mode === "percent"
              ? <Slider id="rc-share" label={copy.share} shown={`${share}%`} value={share} onChange={edit(setShare)} min={20} max={100} step={1} />
              : <Slider id="rc-cents" label={copy.rate} shown={usd(cents / 100, 2)} value={cents} onChange={edit(setCents)} min={30} max={150} step={1} />}
          </div>
          <div className="co">
            <div>
              <p className="soft">{copy.result}</p>
              <p className="big num">{usd(pay, 0)}</p>
            </div>
            <div className="cr">
              <div className="bar"><div style={{ width: `${Math.min(100, part)}%` }} /></div>
              <div className="row"><span className="soft">{part > 100 ? copy.over : copy.part.replace("{n}", part)}</span><b className="num">{copy.aMile.replace("{n}", usd(pay / miles, 2))}</b></div>
              <p className="soft small">{copy.note}</p>
            </div>
          </div>
        </div>
        <ul className="gets">{(role === "owner" ? copy.ownerGets : copy.companyGets).map((x) => <li key={x}>{x}</li>)}</ul>
      </div>
    </section>
  );
}
