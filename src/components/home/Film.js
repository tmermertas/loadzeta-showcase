"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { DocIcon } from "./Phone";
import home from "../../assets/screens/home.webp";

const SCENE_MS = 2600;
const LAST = 4;

// The opening film, 13 seconds: a rate con goes to the Telegram bot and ends up
// as a load on the home screen. Drawn in the page rather than shipped as a
// video, so it stays sharp and adds nothing to download. The chat repeats the
// bot's real English messages. It never runs for a visitor who asked for less
// motion, and it can be paused (WCAG 2.2.2).
export default function Film({ copy }) {
  const [scene, setScene] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const quiet = window.matchMedia("(prefers-reduced-motion: reduce)");
    const stop = () => { if (quiet.matches) { setPlaying(false); setScene(LAST); } };
    stop();
    quiet.addEventListener("change", stop);
    return () => quiet.removeEventListener("change", stop);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => { if (!document.hidden) setScene((s) => (s + 1) % (LAST + 1)); }, SCENE_MS);
    return () => clearInterval(timer);
  }, [playing]);

  return (
    <>
      <div className="ph film" role="img" aria-label={copy.filmAlt}>
        <div className="scr" lang="en" aria-hidden="true">
          {scene < LAST && (
            <>
              <div className="top">Load Zeta bot</div>
              <div className="talk">
                <div className="b me"><span><DocIcon width="100%" /></span><div><b>BH-3312460.pdf</b><br />Rate confirmation</div></div>
                {scene === 1 && <div className="b">Reading the document…</div>}
                {scene >= 2 && (
                  <div className="b">
                    <b>Rate confirmation read</b><br /><br />
                    Load #: BH-3312460<br />Broker: Bluehollow Freight<br />Pickup: Atlanta, GA<br />Delivery: Dallas, TX<br />Miles: 780<br />Rate: $2,850.00<br /><br />
                    Save this load?
                  </div>
                )}
                {scene === 2 && <div className="k"><span>Save</span><span>Cancel</span></div>}
                {scene === 3 && (
                  <div className="b">
                    <b>Load saved</b><br />Gross rate: $2,850.00<br />Your pay: <b className="good">$2,508.00</b><br />Your RPM: <b>$3.22</b>
                  </div>
                )}
              </div>
            </>
          )}
          {/* Always mounted, so the last scene never waits for the picture. */}
          <Image className={scene === LAST ? "" : "off"} src={home} alt="" sizes="300px" loading="eager" />
        </div>
        <i />
      </div>
      <div className="fc">
        <button type="button" aria-label={playing ? copy.pause : copy.play} onClick={() => setPlaying((v) => !v)}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d={playing ? "M3 2h4v12H3zM9 2h4v12H9z" : "M4 2l10 6-10 6z"} />
          </svg>
        </button>
        <span>{copy.scenes[scene]}</span>
      </div>
    </>
  );
}
