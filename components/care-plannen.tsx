"use client";

import { useState } from "react";
import { AppWindow, Check, ChevronDown, ChevronRight, Minus, Sparkles, Sun } from "lucide-react";
import { Tm } from "@/components/tm";
import { PlaatsbezoekModal } from "@/components/plaatsbezoek-modal";

/**
 * Prijzen voor MOS-CARE. Alles staat hier op één plek, zodat je ze makkelijk aanpast.
 * Indicatief, incl. btw. We bevestigen de prijs altijd persoonlijk.
 */
const PRIJS = {
  plan: { jaar: 250, twee: 325 }, // MOS-CARE onderhoudsplan, per beurt, tot `drempel` m²
  los: 375,                        // losse onderhoudsbeurt, tot `drempel` m²
  drempel: 100,                    // m² inbegrepen in de basisprijs
  perM2: 1,                        // € per m² boven de drempel
  maxM2: 250,                      // daarboven: prijs op maat
  paneel: 5,                       // € per zonnepaneel
  raam: 15,                        // € per dakraam of lichtkoepel
};

type Formule = "plan" | "los";
type Ritme = "jaar" | "twee";

/** Inbegrepen, met wat er bij een losse beurt niet bij zit. */
const INBEGREPEN: { t: string; los: boolean }[] = [
  { t: "Volledige dakinspectie", los: true },
  { t: "Preventieve antimosbehandeling", los: true },
  { t: "Dakgoten reinigen", los: true },
  { t: "Kleine herstellingen", los: true },
  { t: "Tot 5 nieuwe dakpannen per beurt", los: true },
  { t: "Digitaal fotorapport", los: true },
  { t: "Voorrang bij herstellingen", los: false },
  { t: "10% korting op grotere herstellingen", los: false },
  { t: "Automatische opvolging", los: false },
];

const euro = (n: number) => `€${Math.round(n)}`;

/** MOS-CARE: kies een onderhoudsplan of een losse beurt, stel je dak en extra's in en zie meteen je prijs. */
export default function CarePlannen() {
  const [formule, setFormule] = useState<Formule>("plan");
  const [ritme, setRitme] = useState<Ritme>("jaar");
  const [inOpen, setInOpen] = useState(false);
  const [m2, setM2] = useState(120);
  const [zon, setZon] = useState(false);
  const [panelen, setPanelen] = useState(12);
  const [ramen, setRamen] = useState(false);
  const [aantalRamen, setAantalRamen] = useState(2);
  const [open, setOpen] = useState(false);

  const basis = formule === "plan" ? PRIJS.plan[ritme] : PRIJS.los;
  const opMaat = m2 >= PRIJS.maxM2;
  const dak = basis + Math.max(0, m2 - PRIJS.drempel) * PRIJS.perM2;
  const zonPrijs = zon ? panelen * PRIJS.paneel : 0;
  const raamPrijs = ramen ? aantalRamen * PRIJS.raam : 0;
  const totaal = dak + zonPrijs + raamPrijs;
  const voordeel = PRIJS.plan.twee - PRIJS.plan.jaar;
  const besparingLos = PRIJS.los - PRIJS.plan.jaar;

  const naam = formule === "plan" ? `MOS-CARE onderhoudsplan (${ritme === "jaar" ? "jaarlijks" : "tweejaarlijks"})` : "Losse onderhoudsbeurt";
  const samenvatting = `${naam} · ${m2}${opMaat ? "+" : ""} m²${zon ? ` · ${panelen} zonnepanelen` : ""}${ramen ? ` · ${aantalRamen} dakramen/lichtkoepels` : ""} · indicatie ${euro(totaal)} per beurt`;

  const schuif = (id: string, label: string, waarde: number, zet: (n: number) => void, min: number, max: number, stap: number, eenheid: string, schaal: [string, string, string]) => (
    <div className="cp-schuifblok">
      <div className="cp-m2-kop"><label htmlFor={id}>{label}</label><b>{waarde}{eenheid}</b></div>
      <input id={id} className="cp-schuif" type="range" min={min} max={max} step={stap} value={waarde} onChange={(e) => zet(Number(e.target.value))}
        style={{ ["--vul" as string]: `${((waarde - min) / (max - min)) * 100}%` }} />
      <div className="cp-schaal"><span>{schaal[0]}</span><span>{schaal[1]}</span><span>{schaal[2]}</span></div>
    </div>
  );

  return (
    <section id="dakzorg-prijs" className="do-sectie do-wit cp-sectie" style={{ scrollMarginTop: 100 }} aria-labelledby="cp-titel">
      <style>{`
        .cp-kaart { max-width: 820px; margin: 0 auto; padding: 44px 40px 30px; border-radius: 24px; color: #FFFFFF;
          background: radial-gradient(600px 320px at 100% 0%, rgba(155,203,108,0.16), transparent 70%), linear-gradient(160deg, #1E3324 0%, #0B0F0C 75%);
          box-shadow: 0 2px 16px rgba(0,0,0,0.07), 0 40px 80px -40px rgba(11,15,12,0.7); }
        .cp-kop { text-align: center; }
        .cp-oog { margin: 0 0 10px; font: 700 12px var(--font-montserrat), system-ui, sans-serif; letter-spacing: .14em; text-transform: uppercase; color: #9BCB6C; }
        .cp-kop h2 { margin: 0; font: 800 clamp(1.6rem, 3vw, 2.2rem)/1.15 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.028em; color: #FFFFFF; }
        .cp-kop h2 span { color: #9BCB6C; }
        .cp-kop p { margin: 10px 0 0; font: 400 15.5px/1.6 var(--font-inter), system-ui, sans-serif; color: rgba(255,255,255,0.7); }

        .cp-stap { padding: 24px 0; border-top: 1px solid rgba(255,255,255,0.1); }
        .cp-stap:first-of-type { margin-top: 28px; }
        .cp-stap-t { margin: 0 0 14px; font: 700 15.5px var(--font-montserrat), system-ui, sans-serif; }
        .cp-stap-t span { color: #9BCB6C; margin-right: 8px; }

        .cp-formules { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; padding-top: 8px; }
        .cp-formule { position: relative; text-align: left; padding: 18px 48px 16px 18px; border-radius: 16px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.14); color: #FFFFFF; cursor: pointer; transition: border-color .2s ease, background-color .2s ease, transform .15s ease; }
        .cp-formule:hover { border-color: rgba(155,203,108,0.6); }
        .cp-formule.aan { border-color: #9BCB6C; background: rgba(155,203,108,0.09); box-shadow: 0 20px 40px -26px rgba(122,181,78,0.7); }
        .cp-formule:focus-visible { outline: 2px solid #FFFFFF; outline-offset: 2px; }
        .cp-formule:active { transform: translateY(1px); }
        .cp-formule b { display: block; font: 800 17px var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.015em; }
        .cp-formule small { display: block; margin-top: 4px; font: 400 13.5px/1.4 var(--font-inter), system-ui, sans-serif; color: rgba(255,255,255,0.65); }
        .cp-formule i { display: block; margin-top: 12px; font: 600 13px var(--font-inter), system-ui, sans-serif; font-style: normal; color: rgba(255,255,255,0.75); }
        .cp-formule i em { font: 800 20px var(--font-montserrat), system-ui, sans-serif; font-style: normal; color: #FFFFFF; }
        .cp-formule.aan i em { color: #9BCB6C; }
        .cp-tip { position: absolute; top: -11px; left: 18px; padding: 4px 10px; border-radius: 999px; background: #9BCB6C; color: #FFFFFF; font: 800 10.5px var(--font-montserrat), system-ui, sans-serif; letter-spacing: .1em; text-transform: uppercase; }
        .cp-radio { position: absolute; top: 18px; right: 18px; width: 20px; height: 20px; border-radius: 50%; border: 2px solid rgba(255,255,255,0.35); display: grid; place-items: center; color: #FFFFFF; }
        .cp-formule.aan .cp-radio { border-color: #9BCB6C; background: #9BCB6C; }

        .cp-ritme-blok { margin-top: 18px; display: flex; align-items: center; justify-content: space-between; gap: 14px; flex-wrap: wrap; }
        .cp-schakel { position: relative; display: inline-grid; grid-template-columns: 1fr 1fr; padding: 4px; border-radius: 999px; background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.12); }
        .cp-schakel::before { content: ""; position: absolute; top: 4px; bottom: 4px; left: 4px; width: calc(50% - 4px); border-radius: 999px; background: #9BCB6C; transition: transform .3s cubic-bezier(.3,.8,.3,1); }
        .cp-schakel.twee::before { transform: translateX(100%); }
        .cp-schakel button { position: relative; z-index: 1; height: 40px; padding: 0 20px; border: 0; background: none; color: rgba(255,255,255,0.75); font: 700 14px var(--font-montserrat), system-ui, sans-serif; cursor: pointer; transition: color .2s ease; }
        .cp-schakel button[aria-checked="true"] { color: #FFFFFF; }
        .cp-schakel button:focus-visible { outline: 2px solid #FFFFFF; outline-offset: 2px; border-radius: 999px; }
        .cp-bespaar { display: inline-flex; align-items: center; gap: 8px; padding: 9px 14px; border-radius: 12px; background: rgba(155,203,108,0.16); border: 1px solid rgba(155,203,108,0.5); color: #B9DE95; font: 700 13.5px var(--font-montserrat), system-ui, sans-serif; transition: opacity .2s ease; }
        .cp-bespaar b { color: #FFFFFF; }
        .cp-bespaar.uit { opacity: 0.5; }

        .cp-in { margin-top: 16px; border-radius: 14px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.1); }
        .cp-in-knop { width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 14px 16px; border: 0; background: none; color: #FFFFFF; font: 700 14.5px var(--font-montserrat), system-ui, sans-serif; cursor: pointer; text-align: left; }
        .cp-in-knop:hover { color: #9BCB6C; }
        .cp-in-knop:focus-visible { outline: 2px solid #FFFFFF; outline-offset: -2px; border-radius: 14px; }
        .cp-in-knop svg { flex: none; color: #9BCB6C; transition: transform .25s ease; }
        .cp-in.open .cp-in-knop svg { transform: rotate(180deg); }
        .cp-in-paneel { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .3s ease; }
        .cp-in.open .cp-in-paneel { grid-template-rows: 1fr; }
        .cp-in-paneel > div { overflow: hidden; }
        .cp-lijst { margin: 0; padding: 0 16px 16px; list-style: none; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px 18px; }
        .cp-lijst li { display: flex; align-items: center; gap: 9px; font: 400 14px/1.4 var(--font-inter), system-ui, sans-serif; color: rgba(255,255,255,0.9); }
        .cp-lijst li svg { flex: none; color: #9BCB6C; }
        .cp-lijst li.nee { color: rgba(255,255,255,0.4); text-decoration: line-through; text-decoration-color: rgba(255,255,255,0.3); }
        .cp-lijst li.nee svg { color: rgba(255,255,255,0.35); }
        .cp-verborgen { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }

        .cp-schuifblok + .cp-schuifblok { margin-top: 18px; }
        .cp-m2-kop { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; font: 400 14px var(--font-inter), system-ui, sans-serif; color: rgba(255,255,255,0.75); }
        .cp-m2-kop b { font: 800 22px var(--font-montserrat), system-ui, sans-serif; color: #9BCB6C; white-space: nowrap; }
        .cp-schuif { -webkit-appearance: none; appearance: none; display: block; width: 100%; height: 8px; margin: 16px 0 8px; border-radius: 999px; cursor: pointer;
          background: linear-gradient(90deg, #9BCB6C 0, #9BCB6C var(--vul), rgba(255,255,255,0.14) var(--vul)); }
        .cp-schuif::-webkit-slider-thumb { -webkit-appearance: none; width: 22px; height: 22px; border-radius: 50%; background: #FFFFFF; border: 3px solid #9BCB6C; box-shadow: 0 4px 10px rgba(0,0,0,0.4); }
        .cp-schuif::-moz-range-thumb { width: 22px; height: 22px; border-radius: 50%; background: #FFFFFF; border: 3px solid #9BCB6C; box-shadow: 0 4px 10px rgba(0,0,0,0.4); }
        .cp-schuif:focus-visible { outline: 2px solid #FFFFFF; outline-offset: 6px; }
        .cp-schaal { display: flex; justify-content: space-between; font: 500 12px var(--font-inter), system-ui, sans-serif; color: rgba(255,255,255,0.5); }
        .cp-maat { margin: 10px 0 0; font: 400 13px var(--font-inter), system-ui, sans-serif; color: rgba(255,255,255,0.6); }

        .cp-extra { border-radius: 14px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.12); transition: border-color .2s ease, background-color .2s ease; }
        .cp-extra + .cp-extra { margin-top: 10px; }
        .cp-extra:hover { border-color: rgba(155,203,108,0.5); }
        .cp-extra.aan { border-color: #9BCB6C; background: rgba(155,203,108,0.07); }
        .cp-extra-knop { width: 100%; display: flex; align-items: center; gap: 12px; padding: 14px 16px; border: 0; background: none; color: #FFFFFF; cursor: pointer; text-align: left; }
        .cp-extra-knop:focus-visible { outline: 2px solid #FFFFFF; outline-offset: -2px; border-radius: 14px; }
        .cp-vink { flex: none; width: 22px; height: 22px; border-radius: 6px; border: 2px solid rgba(255,255,255,0.35); display: grid; place-items: center; color: transparent; transition: background-color .2s ease, border-color .2s ease; }
        .cp-extra.aan .cp-vink { background: #9BCB6C; border-color: #9BCB6C; color: #FFFFFF; }
        .cp-extra-ico { flex: none; color: #9BCB6C; }
        .cp-extra-knop b { flex: 1; min-width: 0; font: 700 14.5px var(--font-montserrat), system-ui, sans-serif; }
        .cp-extra-knop small { font: 500 13px var(--font-inter), system-ui, sans-serif; color: rgba(255,255,255,0.6); white-space: nowrap; }
        .cp-extra-in { padding: 0 16px 16px; }

        .cp-totaal { margin-top: 6px; padding: 22px 24px; border-radius: 16px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); }
        .cp-totaal-t { margin: 0 0 12px; font: 600 13px var(--font-inter), system-ui, sans-serif; color: rgba(255,255,255,0.6); }
        .cp-rij { display: flex; justify-content: space-between; gap: 12px; padding: 4px 0; font: 400 14.5px var(--font-inter), system-ui, sans-serif; color: rgba(255,255,255,0.85); }
        .cp-rij > span:last-child, .cp-nw { white-space: nowrap; }
        @media (max-width: 400px) { .cp-knop { font-size: 14px; padding: 0 14px; } }
        .cp-groot { display: flex; align-items: baseline; flex-wrap: wrap; gap: 6px 10px; margin-top: 14px; padding-top: 16px; border-top: 1px solid rgba(255,255,255,0.12); }
        .cp-groot b { font: 800 44px/1 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.03em; color: #9BCB6C; }
        .cp-groot span { font: 500 14px var(--font-inter), system-ui, sans-serif; color: rgba(255,255,255,0.7); }
        .cp-detail { margin: 8px 0 0; font: 400 13.5px/1.55 var(--font-inter), system-ui, sans-serif; color: rgba(255,255,255,0.65); }
        .cp-knop { display: inline-flex; align-items: center; justify-content: center; gap: 8px; width: 100%; height: 52px; margin-top: 18px; padding: 0 22px; border: 0; border-radius: 10px; background: #9BCB6C; color: #FFFFFF; font: 700 15px var(--font-montserrat), system-ui, sans-serif; cursor: pointer; box-shadow: 0 10px 24px -12px rgba(122,181,78,0.9); transition: background-color .2s ease, transform .15s ease; }
        .cp-knop:hover { background: #7AB54E; }
        .cp-knop:focus-visible { outline: 2px solid #FFFFFF; outline-offset: 3px; }
        .cp-knop:active { transform: translateY(1px); }
        .cp-noot { margin: 18px 0 0; text-align: center; font: 400 13px var(--font-inter), system-ui, sans-serif; color: rgba(255,255,255,0.55); }

        @media (prefers-reduced-motion: reduce) { .cp-schakel::before, .cp-in-paneel, .cp-in-knop svg { transition: none; } }
        @media (max-width: 760px) {
          .cp-kaart { padding: 32px 18px 22px; border-radius: 20px; }
          .cp-formules, .cp-lijst { grid-template-columns: minmax(0, 1fr); }
          .cp-formules { gap: 18px; }
          .cp-ritme-blok { flex-direction: column; align-items: stretch; }
          .cp-schakel { width: 100%; }
          .cp-bespaar { justify-content: center; text-align: center; }
          .cp-groot b { font-size: 38px; }
          .cp-extra-knop { flex-wrap: wrap; }
          .cp-extra-knop small { width: 100%; padding-left: 64px; margin-top: -6px; }
        }
      `}</style>

      <div className="do-wrap">
        <div className="cp-kaart" id="care-calculator" style={{ scrollMarginTop: 100 }}>
          <div className="cp-kop">
            <p className="cp-oog">Jouw dak. Onze zorg.</p>
            <h2 id="cp-titel">Stel je <span>MOS&#8209;CARE<Tm t="™" /> samen.</span></h2>
            <p>Kies je formule, je dak en eventuele extra&rsquo;s. Je ziet meteen je&nbsp;prijs.</p>
          </div>

          {/* 01 Formule */}
          <div className="cp-stap">
            <p className="cp-stap-t"><span>01</span>Kies je formule</p>
            <div className="cp-formules" role="radiogroup" aria-label="Formule">
              <button type="button" role="radio" aria-checked={formule === "plan"} className={formule === "plan" ? "cp-formule aan" : "cp-formule"} onClick={() => setFormule("plan")}>
                <span className="cp-tip">Aanbevolen</span>
                <span className="cp-radio" aria-hidden="true">{formule === "plan" && <Check size={12} strokeWidth={3.5} />}</span>
                <b>MOS&#8209;CARE<Tm t="™" /> onderhoudsplan</b>
                <small>Vaste opvolging, met voorrang en korting</small>
                <i>vanaf <em>{euro(PRIJS.plan.jaar)}</em> per beurt</i>
              </button>
              <button type="button" role="radio" aria-checked={formule === "los"} className={formule === "los" ? "cp-formule aan" : "cp-formule"} onClick={() => setFormule("los")}>
                <span className="cp-radio" aria-hidden="true">{formule === "los" && <Check size={12} strokeWidth={3.5} />}</span>
                <b>Losse onderhoudsbeurt</b>
                <small>Eén keer, zonder verdere afspraken</small>
                <i>vanaf <em>{euro(PRIJS.los)}</em> per beurt</i>
              </button>
            </div>

            {formule === "plan" ? (
              <div className="cp-ritme-blok">
                <div className={ritme === "twee" ? "cp-schakel twee" : "cp-schakel"} role="radiogroup" aria-label="Hoe vaak komen we langs?">
                  <button type="button" role="radio" aria-checked={ritme === "jaar"} onClick={() => setRitme("jaar")}>Jaarlijks</button>
                  <button type="button" role="radio" aria-checked={ritme === "twee"} onClick={() => setRitme("twee")}>Tweejaarlijks</button>
                </div>
                <span className={ritme === "jaar" ? "cp-bespaar" : "cp-bespaar uit"}><Sparkles size={15} aria-hidden="true" />Jaarlijks bespaar je <b>€{voordeel}</b> per beurt</span>
              </div>
            ) : (
              <div className="cp-ritme-blok">
                <span className="cp-bespaar"><Sparkles size={15} aria-hidden="true" />Met het onderhoudsplan betaal je <b>€{besparingLos}</b> minder per beurt</span>
              </div>
            )}

            <div className={inOpen ? "cp-in open" : "cp-in"}>
              <button type="button" className="cp-in-knop" aria-expanded={inOpen} aria-controls="cp-in-lijst" onClick={() => setInOpen(!inOpen)}>
                Wat is inbegrepen?
                <ChevronDown size={18} strokeWidth={2.5} aria-hidden="true" />
              </button>
              <div className="cp-in-paneel" id="cp-in-lijst"><div>
                <ul className="cp-lijst">
                  {INBEGREPEN.map(({ t, los }) => {
                    const ja = formule === "plan" || los;
                    return <li key={t} className={ja ? "" : "nee"}>{ja ? <Check size={15} strokeWidth={3} aria-hidden="true" /> : <Minus size={15} aria-hidden="true" />}{t}{!ja && <span className="cp-verborgen"> (niet bij een losse beurt)</span>}</li>;
                  })}
                </ul>
              </div></div>
            </div>
          </div>

          {/* 02 Dak */}
          <div className="cp-stap">
            <p className="cp-stap-t"><span>02</span>Hoe groot is je dak?</p>
            {schuif("cp-m2", "Geschatte dakoppervlakte", m2, setM2, 50, PRIJS.maxM2, 5, opMaat ? "+ m²" : " m²", ["50 m²", "150 m²", `${PRIJS.maxM2}+ m²`])}
            <p className="cp-maat">Grotere of moeilijk bereikbare daken: prijs op maat.</p>
          </div>

          {/* 03 Extra's */}
          <div className="cp-stap">
            <p className="cp-stap-t"><span>03</span>Extra&rsquo;s</p>
            <div className={zon ? "cp-extra aan" : "cp-extra"}>
              <button type="button" className="cp-extra-knop" aria-pressed={zon} onClick={() => setZon(!zon)}>
                <span className="cp-vink" aria-hidden="true"><Check size={14} strokeWidth={3.5} /></span>
                <Sun size={18} className="cp-extra-ico" aria-hidden="true" />
                <b>Zonnepanelen reinigen</b>
                <small>€{PRIJS.paneel} per paneel</small>
              </button>
              {zon && <div className="cp-extra-in">{schuif("cp-pan", "Aantal zonnepanelen", panelen, setPanelen, 2, 40, 1, "", ["2", "20", "40"])}</div>}
            </div>
            <div className={ramen ? "cp-extra aan" : "cp-extra"}>
              <button type="button" className="cp-extra-knop" aria-pressed={ramen} onClick={() => setRamen(!ramen)}>
                <span className="cp-vink" aria-hidden="true"><Check size={14} strokeWidth={3.5} /></span>
                <AppWindow size={18} className="cp-extra-ico" aria-hidden="true" />
                <b>Dakramen en lichtkoepels reinigen</b>
                <small>€{PRIJS.raam} per stuk</small>
              </button>
              {ramen && <div className="cp-extra-in">{schuif("cp-ramen", "Aantal dakramen en lichtkoepels", aantalRamen, setAantalRamen, 1, 10, 1, "", ["1", "5", "10"])}</div>}
            </div>
          </div>

          {/* Resultaat */}
          <div className="cp-totaal" aria-live="polite">
            <p className="cp-totaal-t">Jouw persoonlijke prijsindicatie</p>
            <div className="cp-rij"><span>{formule === "plan" ? `Onderhoudsplan, ${ritme === "jaar" ? "jaarlijks" : "tweejaarlijks"}` : "Losse onderhoudsbeurt"} <span className="cp-nw">({m2}{opMaat ? "+" : ""}&nbsp;m²)</span></span><span>{euro(dak)}</span></div>
            {zon && <div className="cp-rij"><span>Zonnepanelen ({panelen})</span><span>+ {euro(zonPrijs)}</span></div>}
            {ramen && <div className="cp-rij"><span>Dakramen en lichtkoepels ({aantalRamen})</span><span>+ {euro(raamPrijs)}</span></div>}
            <div className="cp-groot"><b>{opMaat ? "vanaf " : ""}{euro(totaal)}</b><span>per onderhoudsbeurt</span></div>
            <p className="cp-detail">
              {formule === "plan" ? <>{ritme === "jaar" ? "Om de 12 maanden" : "Om de 24 maanden"}, omgerekend {euro(totaal / (ritme === "jaar" ? 12 : 24))} per maand. </> : "Eén beurt, zonder verdere afspraken. "}
              Indicatief, incl. btw. We nemen altijd contact op om je prijs te&nbsp;bevestigen.
            </p>
            <button type="button" className="cp-knop" onClick={() => setOpen(true)}>{formule === "plan" ? "Vraag je onderhoudsplan aan" : "Vraag een beurt aan"}<ChevronRight size={17} /></button>
          </div>
          <p className="cp-noot">Betaling per beurt · Geen maandelijkse kosten · Vrijblijvende prijsberekening</p>
        </div>
      </div>

      <PlaatsbezoekModal open={open} onClose={() => setOpen(false)} defaultDienst="MOS-X Onderhoudsplan" bron={`Onderhoudsplan calculator: ${samenvatting}`} titel={formule === "plan" ? "Vraag je onderhoudsplan aan" : "Vraag een onderhoudsbeurt aan"} subtitel={samenvatting} voorbeeld="Bv. Mijn dak werd vorig jaar gereinigd. Ik wil het graag zo houden." />
    </section>
  );
}
