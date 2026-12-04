"use client";

import { useState } from "react";
import { Check, ChevronRight, Phone } from "lucide-react";
import { Tm } from "@/components/tm";
import { PlaatsbezoekModal } from "@/components/plaatsbezoek-modal";

/**
 * Prijzen voor MOS-CARE. Alles staat hier op één plek, zodat je ze makkelijk aanpast.
 * Indicatief, incl. btw. We nemen altijd contact op om de prijs te bevestigen.
 */
const PRIJS = {
  perM2: { jaar: 2.5, twee: 2.9, los: 3.5 }, // € per m², incl. btw en verplaatsing
  minM2: 80,                                  // kleinste beurt rekenen we als 80 m²
  /** Volumekorting: hoe groter het dak, hoe lager de prijs per m² boven elke grens. */
  schijven: [
    { tot: 100, korting: 0 },
    { tot: 200, korting: 0.35 },
    { tot: Infinity, korting: 0.55 },
  ],
  maxM2: 400,                                 // daarboven: prijs op maat
  paneel: { tot: 20, prijs: 4, daarna: 2.5 }, // € per zonnepaneel; vanaf het 21e paneel voordeliger
};

/** Zonnepanelen: vaste prijs per paneel, vanaf het 21e voordeliger. */
const paneelPrijs = (n: number) => Math.min(n, PRIJS.paneel.tot) * PRIJS.paneel.prijs + Math.max(0, n - PRIJS.paneel.tot) * PRIJS.paneel.daarna;

/** Prijs voor het dak zelf, met volumekorting per schijf. Geeft ook de korting in euro terug. */
function dakprijs(m2: number, tarief: number) {
  let rest = m2, vorige = 0, prijs = 0, korting = 0;
  for (const s of PRIJS.schijven) {
    const deel = Math.max(0, Math.min(rest, s.tot - vorige));
    prijs += deel * tarief * (1 - s.korting);
    korting += deel * tarief * s.korting;
    rest -= deel; vorige = s.tot;
    if (rest <= 0) break;
  }
  return { prijs: Math.max(PRIJS.minM2 * tarief, prijs), korting };
}

/** Wat bij elke beurt zit, van kort naar lang. */
const BASIS = [
  "Dakgoten reinigen",
  "Digitaal fotorapport",
  "Volledige dakinspectie",
  "Tot 5 dakpannen vervangen",
  "Kleine herstellingen tot €150",
  "Preventieve antimosbehandeling",
];
/** Wat het onderhoudsplan daar bovenop geeft, van kort naar lang. */
const PLAN = [
  "Automatisch ingepland",
  "Voorrang na storm of schade",
  "10% korting op grotere herstellingen",
];

type Ritme = "jaar" | "twee";
type Keuze = "plan" | "los";
const euro = (n: number) => `€${Math.round(n)}`;

/** MOS-CARE: onderhoudsplan of losse beurt, met prijs op basis van dakoppervlakte en zonnepanelen. */
export default function CarePlannen() {
  const [ritme, setRitme] = useState<Ritme>("jaar");
  const [m2, setM2] = useState(120);
  const [m2Tekst, setM2Tekst] = useState("120");
  const [zon, setZon] = useState<Record<Keuze, boolean>>({ plan: false, los: false });
  const [panelen, setPanelen] = useState(12);
  const [aanvraag, setAanvraag] = useState<Keuze | null>(null);

  const opMaat = m2 > PRIJS.maxM2;
  const tarief = (k: Keuze) => (k === "plan" ? PRIJS.perM2[ritme] : PRIJS.perM2.los);
  const prijs = (k: Keuze) => dakprijs(m2, tarief(k)).prijs + (zon[k] ? paneelPrijs(panelen) : 0);
  const volume = dakprijs(m2, tarief("plan")).korting;
  const voordeel = dakprijs(m2, PRIJS.perM2.twee).prijs - dakprijs(m2, PRIJS.perM2.jaar).prijs;
  const procent = Math.round((1 - PRIJS.perM2.jaar / PRIJS.perM2.twee) * 100);
  const maanden = ritme === "jaar" ? 12 : 24;

  const samenvatting = (k: Keuze) =>
    `${k === "plan" ? `MOS-CARE onderhoudsplan, ${ritme === "jaar" ? "jaarlijks" : "tweejaarlijks"}` : "Losse onderhoudsbeurt"} · ${m2} m²${zon[k] ? ` · ${panelen} zonnepanelen` : ""} · ${opMaat ? "prijs op maat" : `indicatie ${euro(prijs(k))} per beurt`}`;

  const extra = (k: Keuze) => (
    <div className="cq-extra">
      <p className="cq-label">Optionele extra&rsquo;s:</p>
      <label className="cq-check">
        <input type="checkbox" checked={zon[k]} onChange={(e) => setZon((z) => ({ ...z, [k]: e.target.checked }))} />
        <span>Zonnepanelen reinigen</span>
      </label>
      {zon[k] && (
        <div className="cq-pan">
          <div className="cq-pan-kop"><label htmlFor={`cq-pan-${k}`}>Aantal zonnepanelen</label><b>{panelen}</b></div>
          <input id={`cq-pan-${k}`} className="cq-schuif" type="range" min={2} max={40} step={1} value={panelen} onChange={(e) => setPanelen(Number(e.target.value))}
            style={{ ["--vul" as string]: `${((panelen - 2) / 38) * 100}%` }} />
        </div>
      )}
    </div>
  );

  return (
    <section id="dakzorg-prijs" className="do-sectie do-wit cq-sectie" style={{ scrollMarginTop: 100 }} aria-labelledby="cq-titel">
      <style>{`
        .cq-kop { text-align: center; max-width: 620px; margin: 0 auto; }
        .cq-kop .do-p { margin-top: 14px; }
        .cq-instel { max-width: 880px; margin: 34px auto 0; display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; gap: 20px 40px; padding: 20px 24px; border-radius: 16px; background: #FFFFFF; border: 1px solid #E5E7EB; box-shadow: 0 2px 16px rgba(0,0,0,0.05); }
        .cq-ritme { display: inline-flex; padding: 4px; border-radius: 999px; background: #F7F8F6; border: 1px solid #E5E7EB; }
        .cq-ritme button { display: inline-flex; align-items: center; gap: 8px; height: 40px; padding: 0 18px; border: 0; border-radius: 999px; background: none; color: #545454; font: 700 14px var(--font-montserrat), system-ui, sans-serif; cursor: pointer; transition: background-color .2s ease, color .2s ease; }
        .cq-ritme button:hover { color: #1A1A1A; }
        .cq-ritme button.aan { background: #1A1A1A; color: #FFFFFF; }
        .cq-ritme button:focus-visible { outline: 2px solid #9BCB6C; outline-offset: 2px; }
        .cq-badge { padding: 3px 8px; border-radius: 999px; background: #9BCB6C; color: #FFFFFF; font: 800 11px var(--font-montserrat), system-ui, sans-serif; }
        .cq-m2-kop { display: flex; justify-content: space-between; align-items: baseline; font: 500 14px var(--font-inter), system-ui, sans-serif; color: #545454; }
        .cq-m2-kop b { font: 800 18px var(--font-montserrat), system-ui, sans-serif; color: #1A1A1A; }
        .cq-m2-veld { display: inline-flex; align-items: center; gap: 6px; font: 700 15px var(--font-montserrat), system-ui, sans-serif; color: #1A1A1A; }
        .cq-m2-veld input { width: 84px; height: 38px; padding: 0 10px; border-radius: 10px; border: 1px solid #E5E7EB; background: #F7F8F6; color: #1A1A1A; font: 800 17px var(--font-montserrat), system-ui, sans-serif; text-align: right; transition: border-color .2s ease; -moz-appearance: textfield; }
        .cq-m2-veld input::-webkit-outer-spin-button, .cq-m2-veld input::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
        .cq-m2-veld input:hover { border-color: #9BCB6C; }
        .cq-m2-veld input:focus-visible { outline: 2px solid #9BCB6C; outline-offset: 1px; border-color: #9BCB6C; }
        .cq-schuif { -webkit-appearance: none; appearance: none; display: block; width: 100%; height: 6px; margin: 12px 0 0; border-radius: 999px; cursor: pointer;
          background: linear-gradient(90deg, #9BCB6C 0, #9BCB6C var(--vul), #E5E7EB var(--vul)); }
        .cq-schuif::-webkit-slider-thumb { -webkit-appearance: none; width: 20px; height: 20px; border-radius: 50%; background: #FFFFFF; border: 3px solid #9BCB6C; box-shadow: 0 2px 6px rgba(0,0,0,0.25); }
        .cq-schuif::-moz-range-thumb { width: 20px; height: 20px; border-radius: 50%; background: #FFFFFF; border: 3px solid #9BCB6C; box-shadow: 0 2px 6px rgba(0,0,0,0.25); }
        .cq-schuif:focus-visible { outline: 2px solid #9BCB6C; outline-offset: 6px; }
        .cq-voordeel { grid-column: 1 / -1; margin: -6px 0 0; font: 500 13.5px var(--font-inter), system-ui, sans-serif; color: #545454; }
        .cq-voordeel b { color: #5E9A3A; }

        .cq-raster { max-width: 880px; margin: 30px auto 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; align-items: stretch; }
        .cq-kaart { position: relative; display: flex; flex-direction: column; border-radius: 20px; overflow: hidden; }
        .cq-plan { overflow: visible; background: #111A13; color: #FFFFFF; box-shadow: 0 30px 60px -30px rgba(11,15,12,0.6); }
        .cq-los { background: #FFFFFF; color: #1A1A1A; border: 1px solid #E5E7EB; box-shadow: 0 2px 16px rgba(0,0,0,0.07); margin-top: 14px; }
        .cq-tip { position: absolute; top: -14px; left: 50%; transform: translateX(-50%); padding: 6px 16px; border-radius: 999px; background: #9BCB6C; color: #FFFFFF; font: 700 13px var(--font-montserrat), system-ui, sans-serif; white-space: nowrap; }
        .cq-band { padding: 16px 28px; font: 600 13.5px var(--font-inter), system-ui, sans-serif; }
        .cq-plan .cq-band { padding-top: 22px; color: rgba(255,255,255,0.85); }
        .cq-los .cq-band { background: #F7F8F6; border-bottom: 1px solid #E5E7EB; color: #1A1A1A; }
        .cq-body { flex: 1; display: flex; flex-direction: column; padding: 18px 28px 28px; }
        .cq-naam { margin: 0; font: 800 21px/1.2 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.02em; }
        .cq-sub { margin: 6px 0 0; font: 400 15px var(--font-inter), system-ui, sans-serif; color: rgba(255,255,255,0.7); }
        .cq-los .cq-sub { color: #545454; }
        .cq-prijs { margin: 20px 0 0; display: flex; align-items: baseline; gap: 8px; }
        .cq-prijs b { font: 800 44px/1 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.03em; }
        .cq-prijs span { font: 500 15px var(--font-inter), system-ui, sans-serif; color: rgba(255,255,255,0.7); }
        .cq-los .cq-prijs span { color: #545454; }
        .cq-klein { margin: 8px 0 0; min-height: 20px; font: 400 13px var(--font-inter), system-ui, sans-serif; color: rgba(255,255,255,0.6); }
        .cq-los .cq-klein { color: #545454; }
        .cq-lijn { height: 1px; margin: 22px 0 18px; background: rgba(255,255,255,0.14); }
        .cq-los .cq-lijn { background: #E5E7EB; }
        .cq-label { margin: 0 0 12px; font: 500 14px var(--font-inter), system-ui, sans-serif; color: rgba(255,255,255,0.7); }
        .cq-los .cq-label { color: #545454; }
        .cq-lijst { margin: 0; padding: 0; list-style: none; display: grid; gap: 10px; }
        .cq-lijst li { display: flex; align-items: center; gap: 10px; font: 400 14.5px/1.4 var(--font-inter), system-ui, sans-serif; }
        .cq-lijst svg { flex: none; color: #9BCB6C; }
        .cq-extra { margin-top: 20px; padding-top: 18px; border-top: 1px solid rgba(255,255,255,0.14); }
        .cq-los .cq-extra { border-top-color: #E5E7EB; }
        .cq-check { display: flex; align-items: center; gap: 10px; cursor: pointer; font: 500 14.5px var(--font-inter), system-ui, sans-serif; }
        .cq-check input { width: 18px; height: 18px; margin: 0; accent-color: #9BCB6C; cursor: pointer; }
        .cq-check small { color: rgba(255,255,255,0.6); }
        .cq-los .cq-check small { color: #545454; }
        .cq-pan { margin-top: 14px; }
        .cq-pan-kop { display: flex; justify-content: space-between; align-items: baseline; font: 500 13.5px var(--font-inter), system-ui, sans-serif; color: rgba(255,255,255,0.75); }
        .cq-los .cq-pan-kop { color: #545454; }
        .cq-pan-kop b { font: 800 16px var(--font-montserrat), system-ui, sans-serif; }
        .cq-plan .cq-schuif { background: linear-gradient(90deg, #9BCB6C 0, #9BCB6C var(--vul), rgba(255,255,255,0.18) var(--vul)); }
        .cq-ruimte { flex: 1; min-height: 24px; }
        .cq-knop { display: inline-flex; align-items: center; justify-content: center; gap: 8px; width: 100%; height: 54px; border-radius: 999px; font: 700 15.5px var(--font-montserrat), system-ui, sans-serif; cursor: pointer; transition: background-color .2s ease, border-color .2s ease, color .2s ease, box-shadow .2s ease, transform .15s ease; }
        .cq-knop-g { border: 0; background: #9BCB6C; color: #FFFFFF; box-shadow: 0 10px 24px -12px rgba(122,181,78,0.9); }
        .cq-knop-g:hover { background: #7AB54E; }
        .cq-knop-l { background: #FFFFFF; color: #1A1A1A; border: 1.5px solid #1A1A1A; }
        .cq-knop-l:hover { border-color: #7AB54E; color: #7AB54E; }
        .cq-knop:focus-visible { outline: 2px solid #9BCB6C; outline-offset: 3px; }
        .cq-knop:active { transform: translateY(1px); }
        .cq-noot { max-width: 880px; margin: 22px auto 0; text-align: center; font: 400 13.5px var(--font-inter), system-ui, sans-serif; color: #545454; }
        .cq-maat { max-width: 880px; margin: 22px auto 0; display: flex; align-items: center; justify-content: space-between; gap: 18px 28px; flex-wrap: wrap; padding: 20px 24px; border-radius: 16px; background: #F7F8F6; border: 1px solid #E5E7EB; }
        .cq-maat p { margin: 0; flex: 1 1 320px; font: 400 15px/1.55 var(--font-inter), system-ui, sans-serif; color: #545454; text-wrap: balance; }
        .cq-maat b { color: #1A1A1A; font-weight: 700; }
        .cq-maat-knoppen { display: flex; gap: 10px; flex-wrap: wrap; }
        .cq-maat-knop { display: inline-flex; align-items: center; justify-content: center; gap: 8px; height: 46px; padding: 0 18px; border-radius: 10px; font: 700 14px var(--font-montserrat), system-ui, sans-serif; text-decoration: none; cursor: pointer; transition: background-color .2s ease, border-color .2s ease, color .2s ease, transform .15s ease; }
        .cq-maat-g { border: 0; background: #9BCB6C; color: #FFFFFF; box-shadow: 0 10px 24px -12px rgba(122,181,78,0.9); }
        .cq-maat-g:hover { background: #7AB54E; }
        .cq-maat-l { background: #FFFFFF; color: #1A1A1A; border: 1px solid #E5E7EB; }
        .cq-maat-l:hover { border-color: #9BCB6C; color: #7AB54E; }
        .cq-maat-knop:focus-visible { outline: 2px solid #9BCB6C; outline-offset: 3px; }
        .cq-maat-knop:active { transform: translateY(1px); }
        @media (max-width: 820px) {
          .cq-maat { padding: 18px; } .cq-maat-knoppen, .cq-maat-knop { width: 100%; }
          .cq-instel { grid-template-columns: minmax(0, 1fr); padding: 18px; }
          .cq-ritme { justify-self: center; }
          .cq-voordeel { text-align: center; }
          .cq-raster { grid-template-columns: minmax(0, 1fr); gap: 28px; }
          .cq-los { margin-top: 0; }
          .cq-body { padding: 16px 20px 22px; }
          .cq-band { padding-left: 20px; padding-right: 20px; }
        }
      `}</style>

      <div className="do-wrap">
        <div className="cq-kop">
          <p className="do-oog">Prijs</p>
          <h2 id="cq-titel" className="do-h2">Een vaste prijs, <span>per beurt.</span></h2>
          <p className="do-p">Kies hoe vaak we langskomen en hoe groot je dak is. Je ziet meteen je&nbsp;prijs.</p>
        </div>

        <div className="cq-instel">
          <div className="cq-ritme" role="radiogroup" aria-label="Hoe vaak komen we langs?">
            <button type="button" role="radio" aria-checked={ritme === "jaar"} className={ritme === "jaar" ? "aan" : ""} onClick={() => setRitme("jaar")}>Jaarlijks <span className="cq-badge">−{procent}%</span></button>
            <button type="button" role="radio" aria-checked={ritme === "twee"} className={ritme === "twee" ? "aan" : ""} onClick={() => setRitme("twee")}>Tweejaarlijks</button>
          </div>
          <div>
            <div className="cq-m2-kop"><label htmlFor="cq-m2-in">Geschatte dakoppervlakte</label>
              <span className="cq-m2-veld"><input id="cq-m2-in" type="number" inputMode="numeric" min={20} max={9999} value={m2Tekst}
                onChange={(e) => { const t = e.target.value.replace(/\D/g, "").slice(0, 4); setM2Tekst(t); const n = Number(t); if (n >= 20) setM2(n); }}
                onBlur={() => setM2Tekst(String(m2))} aria-label="Dakoppervlakte in m²" /> m²</span></div>
            <input id="cq-m2" className="cq-schuif" type="range" min={50} max={PRIJS.maxM2} step={5} value={Math.min(m2, PRIJS.maxM2)} aria-label="Dakoppervlakte schuifbalk" onChange={(e) => { setM2(Number(e.target.value)); setM2Tekst(e.target.value); }}
              style={{ ["--vul" as string]: `${((Math.min(m2, PRIJS.maxM2) - 50) / (PRIJS.maxM2 - 50)) * 100}%` }} />
          </div>
          {opMaat ? <p className="cq-voordeel">Daken boven {PRIJS.maxM2} m² bekijken we ter plaatse. Je krijgt een <b>prijs op maat</b>, met extra volumekorting.</p> : <p className="cq-voordeel">Jaarlijks onderhoud is <b>{euro(voordeel)} voordeliger per beurt</b> dan om de twee jaar.{volume > 0 && <> Voor jouw dak krijg je ook <b>{euro(volume)} volumekorting</b>.</>}</p>}
        </div>

        <div className="cq-raster">
          <div className="cq-kaart cq-plan">
            <span className="cq-tip">Aanbevolen</span>
            <p className="cq-band">Vanzelf {ritme === "jaar" ? "elk jaar" : "om de twee jaar"} ingepland</p>
            <div className="cq-body">
              <p className="cq-naam">MOS&#8209;CARE<Tm t="™" /> onderhoudsplan</p>
              <p className="cq-sub">{ritme === "jaar" ? "Eén beurt per jaar." : "Eén beurt om de twee jaar."}</p>
              <p className="cq-prijs">{opMaat ? <b>Op maat</b> : <><b>{euro(prijs("plan"))}</b><span>per beurt</span></>}</p>
              <p className="cq-klein">{opMaat ? "Voor grote daken maken we een prijs op maat" : `Omgerekend ${euro(prijs("plan") / maanden)} per maand, zonder maandbedrag`}</p>
              <div className="cq-lijn" />
              <p className="cq-label">Wat je krijgt:</p>
              <ul className="cq-lijst">{[...BASIS, ...PLAN].map((t) => <li key={t}><Check size={16} strokeWidth={3} aria-hidden="true" />{t}</li>)}</ul>
              {extra("plan")}
              <div className="cq-ruimte" />
              <button type="button" className="cq-knop cq-knop-g" onClick={() => setAanvraag("plan")}>Kies dit plan<ChevronRight size={17} /></button>
            </div>
          </div>

          <div className="cq-kaart cq-los">
            <p className="cq-band">Eenmalig, standaardprijs</p>
            <div className="cq-body">
              <p className="cq-naam">Losse onderhoudsbeurt</p>
              <p className="cq-sub">Eén beurt, zonder contract.</p>
              <p className="cq-prijs">{opMaat ? <b>Op maat</b> : <><b>{euro(prijs("los"))}</b><span>eenmalig</span></>}</p>
              <p className="cq-klein">Eenmalige betaling</p>
              <div className="cq-lijn" />
              <p className="cq-label">Wat je krijgt:</p>
              <ul className="cq-lijst">{BASIS.map((t) => <li key={t}><Check size={16} strokeWidth={3} aria-hidden="true" />{t}</li>)}</ul>
              {extra("los")}
              <div className="cq-ruimte" />
              <button type="button" className="cq-knop cq-knop-l" onClick={() => setAanvraag("los")}>Boek een losse beurt</button>
            </div>
          </div>
        </div>

        <p className="cq-noot">Indicatieve prijzen, incl. btw en verplaatsing. Hoe groter je dak, hoe voordeliger. We nemen altijd contact op om je prijs te&nbsp;bevestigen.</p>
        <div className="cq-maat">
          <p><b>Liever een plan op maat?</b> We bekijken je dak ter plaatse en stellen samen het onderhoudsplan&nbsp;op.</p>
          <div className="cq-maat-knoppen">
            <button type="button" className="cq-maat-knop cq-maat-g" onClick={() => setAanvraag("plan")}>Plan een gratis dakinspectie<ChevronRight size={16} /></button>
            <a className="cq-maat-knop cq-maat-l" href="tel:+32468352869"><Phone size={15} />Bel Yannick</a>
          </div>
        </div>
      </div>

      <PlaatsbezoekModal open={aanvraag !== null} onClose={() => setAanvraag(null)} defaultDienst="MOS-X Onderhoudsplan"
        bron={`Onderhoudsplan: ${samenvatting(aanvraag ?? "plan")}`}
        titel={aanvraag === "los" ? "Boek een losse onderhoudsbeurt" : "Vraag je onderhoudsplan aan"}
        subtitel={samenvatting(aanvraag ?? "plan")}
        voorbeeld="Bv. Mijn dak werd vorig jaar gereinigd. Ik wil het graag zo houden." />
    </section>
  );
}
