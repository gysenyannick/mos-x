"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { bewaarCookieKeuze, COOKIE_OPEN_EVENT, leesCookieKeuze, type CookieKeuze } from "@/lib/cookie-keuze";

/** Mosplekjes op het koekje (in een vak van 120×120). Bij "Accepteren" spuiten we ze weg. */
const PLEKKEN = [
  { x: 36, y: 38 },
  { x: 76, y: 34 },
  { x: 84, y: 70 },
  { x: 46, y: 80 },
];
const BOLLETJES: [number, number, number, string][] = [
  [0, 0, 8.5, "#7AB54E"],
  [6.5, -4.5, 5.5, "#9BCB6C"],
  [-6, 4.5, 5.5, "#9BCB6C"],
  [3.5, 6.5, 4.5, "#7AB54E"],
];
const CHIPS: [number, number, number][] = [
  [58, 54, 3.4], [26, 62, 3], [92, 50, 2.6], [62, 72, 2.8], [44, 24, 2.4], [86, 88, 2.6], [30, 88, 2.2], [60, 102, 2.4],
];

export default function CookieKoekje() {
  const [open, setOpen] = useState(false);
  const [weg, setWeg] = useState(false);
  const [proper, setProper] = useState(false);
  const timers = useRef<number[]>([]);

  const wacht = (ms: number, fn: () => void) => { timers.current.push(window.setTimeout(fn, ms)); };

  const toon = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setProper(false);
    setWeg(false);
    setOpen(true);
  }, []);

  useEffect(() => {
    if (!leesCookieKeuze()) wacht(1200, toon);
    window.addEventListener(COOKIE_OPEN_EVENT, toon);
    const t = timers.current;
    return () => { window.removeEventListener(COOKIE_OPEN_EVENT, toon); t.forEach(clearTimeout); };
  }, [toon]);

  useEffect(() => {
    document.documentElement.classList.toggle("cookie-open", open && !weg);
  }, [open, weg]);

  const kies = (k: CookieKeuze) => {
    if (weg) return;
    if (k === "ja") setProper(true);
    wacht(k === "ja" ? 550 : 0, () => {
      bewaarCookieKeuze(k);
      setWeg(true);
      wacht(400, () => setOpen(false));
    });
  };

  if (!open) return null;

  return (
    <section className={`ck${weg ? " ck-weg" : ""}`} role="region" aria-labelledby="ck-titel">
      <style>{CSS}</style>
      <svg className="ck-koekje" viewBox="0 0 120 120" aria-hidden="true">
        <defs>
          <radialGradient id="ck-deeg" cx="40%" cy="35%" r="70%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#E5E7EB" />
          </radialGradient>
        </defs>
        <path
          d="M60 7c7 0 9 4 15 5s10-2 15 2 3 9 7 13 9 3 11 9-2 9-1 15 5 9 3 15-7 6-9 11 0 10-5 14-9 1-14 4-6 8-12 9-9-3-15-3-9 4-14 2-4-7-9-10-11-1-14-6 2-9-1-14-9-4-10-10 4-8 4-14-5-9-2-14 8-4 11-9 1-10 6-13 9 1 14-2 7-8 14-8z"
          fill="url(#ck-deeg)" stroke="#E5E7EB" strokeWidth="1.5"
        />
        {CHIPS.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={i % 2 ? "#545454" : "#1A1A1A"} />)}
        {PLEKKEN.map((p, i) => (
          <g key={i} className={`ck-mos${proper ? " ck-mos-weg" : ""}`} style={{ transformOrigin: `${p.x}px ${p.y}px`, transitionDelay: `${i * 70}ms` }}>
            {BOLLETJES.map(([dx, dy, r, kleur], j) => <circle key={j} cx={p.x + dx} cy={p.y + dy} r={r} fill={kleur} />)}
          </g>
        ))}
      </svg>

      <div className="ck-tekst">
        <h2 id="ck-titel" className="ck-titel">Deze website gebruikt cookies</h2>
        <p className="ck-uitleg">
          We gebruiken cookies om de site goed te laten werken. Google Maps en onze reviews plaatsen ook cookies. Geen zorgen, ze zijn mosvrij. <Link href="/privacyverklaring">Meer info</Link>
        </p>
      </div>

      <div className="ck-knoppen">
        <button type="button" className="ck-knop ck-ja" onClick={() => kies("ja")}>Accepteren</button>
        <button type="button" className="ck-knop ck-nee" onClick={() => kies("nee")}>Weigeren</button>
      </div>
    </section>
  );
}

const CSS = `
  .ck { position: fixed; left: 24px; bottom: 24px; z-index: 70; width: 380px; max-width: calc(100vw - 32px);
    display: grid; grid-template-columns: 64px minmax(0, 1fr); gap: 0 14px; align-items: center; padding: 18px;
    background: #FFFFFF; border: 1px solid #E5E7EB; border-radius: 16px;
    box-shadow: 0 2px 16px rgba(0,0,0,0.07), 0 24px 60px -24px rgba(26,26,26,0.35);
    animation: ck-in .45s cubic-bezier(.22,1,.36,1) both; }
  .ck-weg { animation: ck-uit .4s ease forwards; }
  @keyframes ck-in { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
  @keyframes ck-uit { to { opacity: 0; transform: translateY(24px); } }

  .ck-koekje { display: block; width: 64px; height: 64px; filter: drop-shadow(0 4px 8px rgba(26,26,26,0.12)); }
  .ck-mos { transition: transform .4s cubic-bezier(.5,-0.4,.7,1), opacity .4s ease; }
  .ck-mos-weg { transform: scale(0); opacity: 0; }

  .ck-tekst { min-width: 0; }
  .ck-titel { margin: 0 0 4px; font: 800 16px/1.25 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.028em; color: #1A1A1A; }
  .ck-uitleg { margin: 0; font: 400 13.5px/1.5 var(--font-inter), system-ui, sans-serif; color: #545454; text-wrap: pretty; }
  .ck-uitleg a { color: #1A1A1A; font-weight: 500; text-decoration: underline; text-decoration-color: #9BCB6C; text-underline-offset: 3px; }
  .ck-uitleg a:hover { color: #7AB54E; }
  .ck-uitleg a:focus-visible { outline: 2px solid #9BCB6C; outline-offset: 2px; border-radius: 2px; }

  .ck-knoppen { grid-column: 1 / -1; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 14px; }
  .ck-knop { height: 44px; padding: 0 12px; border-radius: 10px; cursor: pointer; font: 700 14px var(--font-montserrat), system-ui, sans-serif;
    transition: background-color .2s ease, border-color .2s ease, color .2s ease, box-shadow .2s ease, transform .15s ease; }
  .ck-knop:active { transform: translateY(1px); }
  .ck-knop:focus-visible { outline: 2px solid #1A1A1A; outline-offset: 3px; }
  .ck-ja { border: 0; background: #9BCB6C; color: #FFFFFF; box-shadow: 0 10px 24px -12px rgba(155,203,108,0.9); }
  .ck-ja:hover { background: #7AB54E; box-shadow: 0 12px 28px -12px rgba(122,181,78,0.9); }
  .ck-nee { border: 1.5px solid #E5E7EB; background: #FFFFFF; color: #1A1A1A; }
  .ck-nee:hover { border-color: #9BCB6C; color: #7AB54E; }

  @media (max-width: 640px) {
    .ck { left: 12px; right: 12px; bottom: 12px; width: auto; max-width: none; grid-template-columns: 52px minmax(0, 1fr); gap: 0 12px; padding: 16px; }
    .ck-koekje { width: 52px; height: 52px; }
    .ck-titel { font-size: 15px; }
    .ck-uitleg { font-size: 13px; }
    html.cookie-open .whatsapp-fab { opacity: 0; pointer-events: none; }
  }
  @media (prefers-reduced-motion: reduce) {
    .ck, .ck-weg { animation: none; }
    .ck-weg { opacity: 0; }
    .ck-mos { transition: none; }
  }
`;
