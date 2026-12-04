"use client";

import { useState } from "react";
import { Check, CheckCircle2, ChevronRight } from "lucide-react";
import { Tm } from "@/components/tm";
import { PlaatsbezoekModal } from "@/components/plaatsbezoek-modal";

/**
 * Prijzen van MOS-CARE en MOS-CARE PLUS. Alles staat hier op één plek, zodat je ze makkelijk aanpast.
 * Indicatief, incl. btw.
 */
const PRIJS = {
  basis: { jaar: 250, twee: 325 },  // MOS-CARE per beurt, tot `drempel` m²
  drempel: 100,                      // m² inbegrepen in de basisprijs
  perM2: 1,                          // € per m² boven de drempel
  maxM2: 250,                        // daarboven: prijs op maat
  plus: 95,                          // meerprijs MOS-CARE PLUS per beurt
  paneel: { care: 5, plus: 3.5 },    // € per zonnepaneel, met PLUS voordeliger
};

type Ritme = "jaar" | "twee";
type Plan = "care" | "plus";

const CARE = [
  "Volledige dakinspectie",
  "Preventieve antimosbehandeling",
  "Dakgoten reinigen",
  "Kleine herstellingen",
  "Voorrang bij herstellingen",
  "Digitaal fotorapport",
  "Automatische opvolging",
  "Tot 5 nieuwe dakpannen per beurt",
];
const PLUS = [
  "Dakramen extern reinigen",
  "Lichtkoepels reinigen",
  "Zonnepanelen reinigen aan voordeeltarief",
  "Voordelig tarief voor bijkomende interventies",
];

const euro = (n: number) => `€${Math.round(n)}`;

/** MOS-CARE: twee onderhoudsformules en een calculator op basis van dakoppervlakte en zonnepanelen. */
export default function CarePlannen() {
  const [ritme, setRitme] = useState<Ritme>("jaar");
  const [plan, setPlan] = useState<Plan>("care");
  const [m2, setM2] = useState(120);
  const [zon, setZon] = useState(false);
  const [panelen, setPanelen] = useState(12);
  const [open, setOpen] = useState(false);

  const vanaf = (p: Plan, r: Ritme) => PRIJS.basis[r] + (p === "plus" ? PRIJS.plus : 0);
  const dak = PRIJS.basis[ritme] + Math.max(0, m2 - PRIJS.drempel) * PRIJS.perM2;
  const plusPrijs = plan === "plus" ? PRIJS.plus : 0;
  const zonPrijs = zon ? Math.round(panelen * PRIJS.paneel[plan]) : 0;
  const totaal = dak + plusPrijs + zonPrijs;
  const maanden = ritme === "jaar" ? 12 : 24;
  const opMaat = m2 >= PRIJS.maxM2;

  const kies = (p: Plan) => {
    setPlan(p);
    document.getElementById("care-calculator")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const samenvatting = `MOS-CARE${plan === "plus" ? " PLUS" : ""} · ${ritme === "jaar" ? "jaarlijks" : "tweejaarlijks"} · ${m2}${opMaat ? "+" : ""} m²${zon ? ` · ${panelen} zonnepanelen` : ""} · indicatie ${euro(totaal)}`;

  const ritmeKnop = () => (
    <div className="cp-ritme" role="tablist" aria-label="Hoe vaak komen we langs?">
      <button type="button" role="tab" aria-selected={ritme === "jaar"} className={ritme === "jaar" ? "aan" : ""} onClick={() => setRitme("jaar")}>Jaarlijks</button>
      <button type="button" role="tab" aria-selected={ritme === "twee"} className={ritme === "twee" ? "aan" : ""} onClick={() => setRitme("twee")}>Tweejaarlijks</button>
    </div>
  );

  return (
    <section id="dakzorg-prijs" className="do-sectie do-wit cp-sectie" style={{ scrollMarginTop: 100 }} aria-labelledby="cp-titel">
      <style>{`
        .cp-kaart { max-width: 1000px; margin: 0 auto; padding: 44px 40px 28px; border-radius: 24px; color: #FFFFFF;
          background: radial-gradient(600px 320px at 100% 0%, rgba(155,203,108,0.16), transparent 70%), linear-gradient(160deg, #1E3324 0%, #0B0F0C 75%);
          box-shadow: 0 2px 16px rgba(0,0,0,0.07), 0 40px 80px -40px rgba(11,15,12,0.7); }
        .cp-kaart + .cp-kaart { margin-top: 28px; }
        .cp-kop { text-align: center; }
        .cp-oog { margin: 0 0 10px; font: 700 12px var(--font-montserrat), system-ui, sans-serif; letter-spacing: .14em; text-transform: uppercase; color: #9BCB6C; }
        .cp-kop h2 { margin: 0; font: 800 clamp(1.6rem, 3vw, 2.2rem)/1.15 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.028em; color: #FFFFFF; }
        .cp-kop h2 span { color: #9BCB6C; }
        .cp-kop p { margin: 10px 0 0; font: 400 15.5px/1.6 var(--font-inter), system-ui, sans-serif; color: rgba(255,255,255,0.7); }
        .cp-ritme { display: inline-flex; gap: 4px; margin: 26px auto 0; padding: 4px; border-radius: 999px; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); }
        .cp-ritme button { height: 38px; padding: 0 18px; border: 0; border-radius: 999px; background: none; color: rgba(255,255,255,0.7); font: 600 14px var(--font-montserrat), system-ui, sans-serif; cursor: pointer; transition: background-color .2s ease, color .2s ease; }
        .cp-ritme button:hover { color: #FFFFFF; }
        .cp-ritme button.aan { background: #9BCB6C; color: #FFFFFF; }
        .cp-ritme button:focus-visible { outline: 2px solid #FFFFFF; outline-offset: 2px; }
        .cp-midden { display: flex; flex-direction: column; align-items: center; }
        .cp-voordeel { display: inline-flex; align-items: center; gap: 6px; min-height: 20px; margin: 10px 0 0; font: 600 13px var(--font-inter), system-ui, sans-serif; color: #9BCB6C; }

        .cp-plannen { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; margin-top: 26px; }
        .cp-plan { display: flex; flex-direction: column; padding: 26px 26px 24px; border-radius: 18px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.12); transition: border-color .2s ease, transform .25s ease; }
        .cp-plan:hover { transform: translateY(-3px); }
        .cp-plan.plus { border-color: #9BCB6C; background: rgba(155,203,108,0.06); box-shadow: 0 24px 50px -30px rgba(122,181,78,0.6); }
        .cp-naam { margin: 0; font: 800 20px var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.02em; }
        .cp-naam em { font-style: normal; color: #9BCB6C; }
        .cp-sub { margin: 6px 0 0; font: 400 14px var(--font-inter), system-ui, sans-serif; color: rgba(255,255,255,0.65); }
        .cp-vanaf { margin: 18px 0 0; font: 600 12px var(--font-inter), system-ui, sans-serif; letter-spacing: .08em; text-transform: uppercase; color: rgba(255,255,255,0.55); }
        .cp-prijs { margin: 2px 0 0; display: flex; align-items: baseline; gap: 8px; }
        .cp-prijs b { font: 800 40px/1 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.03em; }
        .cp-plan.plus .cp-prijs b { color: #9BCB6C; }
        .cp-prijs span { font: 500 14px var(--font-inter), system-ui, sans-serif; color: rgba(255,255,255,0.65); }
        .cp-lijn { height: 1px; margin: 20px 0 18px; background: rgba(255,255,255,0.12); }
        .cp-alles { margin: 0 0 12px; font: 700 15px var(--font-montserrat), system-ui, sans-serif; }
        .cp-lijst { flex: 1; margin: 0 0 22px; padding: 0; list-style: none; display: grid; align-content: start; gap: 11px; }
        .cp-lijst li { display: flex; align-items: center; gap: 10px; font: 400 14.5px/1.4 var(--font-inter), system-ui, sans-serif; color: rgba(255,255,255,0.9); }
        .cp-lijst svg { flex: none; color: #9BCB6C; }
        .cp-knop { display: inline-flex; align-items: center; justify-content: center; gap: 8px; height: 50px; padding: 0 22px; border-radius: 10px; font: 700 15px var(--font-montserrat), system-ui, sans-serif; cursor: pointer; transition: background-color .2s ease, border-color .2s ease, color .2s ease, box-shadow .2s ease, transform .15s ease; }
        .cp-knop-l { background: transparent; color: #FFFFFF; border: 1px solid rgba(155,203,108,0.55); }
        .cp-knop-l:hover { border-color: #9BCB6C; color: #9BCB6C; }
        .cp-knop-g { border: 0; background: #9BCB6C; color: #FFFFFF; box-shadow: 0 10px 24px -12px rgba(122,181,78,0.9); }
        .cp-knop-g:hover { background: #7AB54E; }
        .cp-knop:focus-visible { outline: 2px solid #FFFFFF; outline-offset: 3px; }
        .cp-knop:active { transform: translateY(1px); }
        .cp-noot { margin: 20px 0 0; text-align: center; font: 400 13px var(--font-inter), system-ui, sans-serif; color: rgba(255,255,255,0.55); }

        .cp-calc { max-width: 760px; }
        .cp-stap { padding: 22px 0; border-top: 1px solid rgba(255,255,255,0.1); }
        .cp-stap:first-of-type { margin-top: 26px; }
        .cp-stap-t { margin: 0 0 14px; font: 700 15px var(--font-montserrat), system-ui, sans-serif; }
        .cp-stap-t span { color: #9BCB6C; margin-right: 6px; }
        .cp-m2-kop { display: flex; justify-content: space-between; align-items: baseline; font: 400 14px var(--font-inter), system-ui, sans-serif; color: rgba(255,255,255,0.7); }
        .cp-m2-kop b { font: 800 24px var(--font-montserrat), system-ui, sans-serif; color: #9BCB6C; }
        .cp-schuif { width: 100%; margin: 14px 0 6px; accent-color: #9BCB6C; height: 28px; cursor: pointer; }
        .cp-schaal { display: flex; justify-content: space-between; font: 500 12px var(--font-inter), system-ui, sans-serif; color: rgba(255,255,255,0.5); }
        .cp-maat { margin: 10px 0 0; font: 400 13px var(--font-inter), system-ui, sans-serif; color: rgba(255,255,255,0.6); }
        .cp-keus { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
        .cp-keus button { text-align: left; padding: 16px 18px; border-radius: 14px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.12); color: #FFFFFF; cursor: pointer; transition: border-color .2s ease, background-color .2s ease; }
        .cp-keus button:hover { border-color: rgba(155,203,108,0.6); }
        .cp-keus button.aan { border-color: #9BCB6C; background: rgba(155,203,108,0.08); }
        .cp-keus button:focus-visible { outline: 2px solid #FFFFFF; outline-offset: 2px; }
        .cp-keus b { display: block; font: 800 16px var(--font-montserrat), system-ui, sans-serif; }
        .cp-keus small { display: block; margin-top: 4px; font: 400 13px var(--font-inter), system-ui, sans-serif; color: rgba(255,255,255,0.6); }
        .cp-keus i { display: block; margin-top: 8px; font: 700 18px var(--font-montserrat), system-ui, sans-serif; font-style: normal; }
        .cp-keus button.aan i { color: #9BCB6C; }
        .cp-jn { display: flex; gap: 10px; }
        .cp-jn button { height: 42px; padding: 0 22px; border-radius: 10px; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.14); color: #FFFFFF; font: 600 14px var(--font-montserrat), system-ui, sans-serif; cursor: pointer; }
        .cp-jn button.aan { border-color: #9BCB6C; background: rgba(155,203,108,0.12); color: #9BCB6C; }
        .cp-jn button:focus-visible { outline: 2px solid #FFFFFF; outline-offset: 2px; }
        .cp-panelen { margin-top: 16px; }
        .cp-totaal { margin-top: 8px; padding: 22px 24px; border-radius: 16px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); }
        .cp-totaal-t { margin: 0 0 12px; font: 600 13px var(--font-inter), system-ui, sans-serif; color: rgba(255,255,255,0.6); }
        .cp-rij { display: flex; justify-content: space-between; gap: 12px; padding: 4px 0; font: 400 14.5px var(--font-inter), system-ui, sans-serif; color: rgba(255,255,255,0.85); }
        .cp-groot { display: flex; align-items: baseline; gap: 10px; margin-top: 14px; padding-top: 16px; border-top: 1px solid rgba(255,255,255,0.12); }
        .cp-groot b { font: 800 44px/1 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.03em; color: #9BCB6C; }
        .cp-groot span { font: 500 14px var(--font-inter), system-ui, sans-serif; color: rgba(255,255,255,0.7); }
        .cp-detail { margin: 8px 0 0; font: 400 13.5px/1.5 var(--font-inter), system-ui, sans-serif; color: rgba(255,255,255,0.65); }
        .cp-aanvraag { width: 100%; margin-top: 18px; }
        @media (prefers-reduced-motion: reduce) { .cp-plan, .cp-plan:hover { transition: none; transform: none; } }
        @media (max-width: 760px) {
          .cp-kaart { padding: 32px 18px 22px; border-radius: 20px; }
          .cp-plannen, .cp-keus { grid-template-columns: minmax(0, 1fr); }
          .cp-plan.plus { order: -1; }
          .cp-plan { padding: 22px 20px; }
          .cp-groot b { font-size: 38px; }
        }
      `}</style>

      <div className="do-wrap">
        {/* De twee formules */}
        <div className="cp-kaart">
          <div className="cp-kop">
            <p className="cp-oog">Jouw dak. Onze zorg.</p>
            <h2 id="cp-titel">Kies jouw <span>onderhoudsformule.</span></h2>
            <p>Een vaste prijs per beurt. Geen maandbedrag, geen contract.</p>
          </div>
          <div className="cp-midden">
            {ritmeKnop()}
            <p className="cp-voordeel">{ritme === "jaar" ? `Jaarlijks: €${PRIJS.basis.twee - PRIJS.basis.jaar} voordeliger per beurt` : "Om de twee jaar een volledige beurt"}</p>
          </div>
          <div className="cp-plannen">
            <div className="cp-plan">
              <p className="cp-naam">MOS&#8209;CARE<Tm t="™" /></p>
              <p className="cp-sub">Essentieel dakonderhoud</p>
              <p className="cp-vanaf">Vanaf</p>
              <p className="cp-prijs"><b>{euro(vanaf("care", ritme))}</b><span>per beurt</span></p>
              <div className="cp-lijn" />
              <ul className="cp-lijst">
                {CARE.map((t) => <li key={t}><Check size={16} strokeWidth={3} aria-hidden="true" />{t}</li>)}
              </ul>
              <button type="button" className="cp-knop cp-knop-l" onClick={() => kies("care")}>Kies MOS&#8209;CARE<ChevronRight size={17} /></button>
            </div>
            <div className="cp-plan plus">
              <p className="cp-naam">MOS&#8209;CARE <em>PLUS<Tm t="™" /></em></p>
              <p className="cp-sub">Uitgebreid dakonderhoud</p>
              <p className="cp-vanaf">Vanaf</p>
              <p className="cp-prijs"><b>{euro(vanaf("plus", ritme))}</b><span>per beurt</span></p>
              <div className="cp-lijn" />
              <p className="cp-alles">Alles van MOS&#8209;CARE<Tm t="™" />, plus:</p>
              <ul className="cp-lijst">
                {PLUS.map((t) => <li key={t}><Check size={16} strokeWidth={3} aria-hidden="true" />{t}</li>)}
              </ul>
              <button type="button" className="cp-knop cp-knop-g" onClick={() => kies("plus")}>Kies MOS&#8209;CARE PLUS<ChevronRight size={17} /></button>
            </div>
          </div>
          <p className="cp-noot">Geen maandelijkse kosten · Betaling per onderhoudsbeurt</p>
        </div>

        {/* Calculator */}
        <div className="cp-kaart cp-calc" id="care-calculator" style={{ scrollMarginTop: 100 }}>
          <div className="cp-kop">
            <p className="cp-oog">Jouw prijs</p>
            <h2>Stel je <span>onderhoudsplan samen.</span></h2>
            <p>Bereken in 60 seconden wat jouw dakonderhoud kost.</p>
          </div>

          <div className="cp-stap">
            <p className="cp-stap-t"><span>01</span>Hoe vaak komen we langs?</p>
            {ritmeKnop()}
            {ritme === "jaar" && <p className="cp-voordeel"><CheckCircle2 size={14} aria-hidden="true" />€{PRIJS.basis.twee - PRIJS.basis.jaar} voordeliger per beurt</p>}
          </div>

          <div className="cp-stap">
            <p className="cp-stap-t"><span>02</span>Hoe groot is je dak?</p>
            <div className="cp-m2-kop"><label htmlFor="cp-m2">Geschatte dakoppervlakte</label><b>{m2}{opMaat ? "+" : ""} m²</b></div>
            <input id="cp-m2" className="cp-schuif" type="range" min={50} max={PRIJS.maxM2} step={5} value={m2} onChange={(e) => setM2(Number(e.target.value))} />
            <div className="cp-schaal"><span>50 m²</span><span>150 m²</span><span>{PRIJS.maxM2}+ m²</span></div>
            <p className="cp-maat">Grotere of moeilijk bereikbare daken: prijs op maat.</p>
          </div>

          <div className="cp-stap">
            <p className="cp-stap-t"><span>03</span>Kies je onderhoudsplan</p>
            <div className="cp-keus">
              <button type="button" className={plan === "care" ? "aan" : ""} aria-pressed={plan === "care"} onClick={() => setPlan("care")}>
                <b>MOS&#8209;CARE<Tm t="™" /></b><small>Essentieel onderhoud</small><i>{euro(dak)}</i>
              </button>
              <button type="button" className={plan === "plus" ? "aan" : ""} aria-pressed={plan === "plus"} onClick={() => setPlan("plus")}>
                <b>MOS&#8209;CARE PLUS<Tm t="™" /></b><small>Uitgebreid onderhoud</small><i>{euro(dak + PRIJS.plus)}</i>
              </button>
            </div>
          </div>

          <div className="cp-stap">
            <p className="cp-stap-t"><span>04</span>Zonnepanelen mee laten reinigen?</p>
            <div className="cp-jn">
              <button type="button" className={zon ? "aan" : ""} aria-pressed={zon} onClick={() => setZon(true)}>Ja</button>
              <button type="button" className={!zon ? "aan" : ""} aria-pressed={!zon} onClick={() => setZon(false)}>Nee</button>
            </div>
            {zon && (
              <div className="cp-panelen">
                <div className="cp-m2-kop"><label htmlFor="cp-pan">Aantal zonnepanelen</label><b>{panelen}</b></div>
                <input id="cp-pan" className="cp-schuif" type="range" min={4} max={40} step={1} value={panelen} onChange={(e) => setPanelen(Number(e.target.value))} />
                <div className="cp-schaal"><span>4</span><span>{plan === "plus" ? `€${PRIJS.paneel.plus.toString().replace(".", ",")} per paneel met PLUS` : `€${PRIJS.paneel.care} per paneel`}</span><span>40</span></div>
              </div>
            )}
          </div>

          <div className="cp-totaal" aria-live="polite">
            <p className="cp-totaal-t">Jouw persoonlijke prijsindicatie</p>
            <div className="cp-rij"><span>Dakonderhoud ({m2}{opMaat ? "+" : ""} m²)</span><span>{euro(dak)}</span></div>
            {plan === "plus" && <div className="cp-rij"><span>Uitbreiding PLUS</span><span>+ {euro(PRIJS.plus)}</span></div>}
            {zon && <div className="cp-rij"><span>Zonnepanelen ({panelen})</span><span>+ {euro(zonPrijs)}</span></div>}
            <div className="cp-groot"><b>{opMaat ? "vanaf " : ""}{euro(totaal)}</b><span>per onderhoudsbeurt</span></div>
            <p className="cp-detail">{ritme === "jaar" ? "Om de 12 maanden" : "Om de 24 maanden"} · Indicatief, incl. btw<br />Omgerekend {euro(totaal / maanden)} per maand, zonder maandelijkse betaling.</p>
            <button type="button" className="cp-knop cp-knop-g cp-aanvraag" onClick={() => setOpen(true)}>Vraag mijn onderhoudsplan aan<ChevronRight size={17} /></button>
          </div>
          <p className="cp-noot">Betaling per beurt · Geen verplichte looptijd · Vrijblijvende prijsberekening</p>
        </div>
      </div>

      <PlaatsbezoekModal open={open} onClose={() => setOpen(false)} defaultDienst="MOS-X Onderhoudsplan" bron={`Onderhoudsplan calculator: ${samenvatting}`} titel="Vraag je onderhoudsplan aan" subtitel={samenvatting} voorbeeld="Bv. Mijn dak werd vorig jaar gereinigd. Ik wil het graag zo houden." />
    </section>
  );
}
