"use client";

import { useState } from "react";
import Link from "next/link";
import { CalendarCheck, Check, ChevronDown, ChevronRight, Loader2, MapPin, Phone } from "lucide-react";
import BackLink from "@/components/back-link";
import PageLayout from "@/components/page-layout";
import BeforeAfterSlider from "@/components/before-after-slider";
import HeroVertrouwen from "@/components/hero-vertrouwen";
import WerkgebiedCheck from "@/components/werkgebied-check";
import SiteReviews from "@/components/site-reviews";
import { PlaatsbezoekModal } from "@/components/plaatsbezoek-modal";
import { DIENST_CSS } from "@/components/dienst-stijl";
import { COATING_CSS } from "@/components/coating-stijl";

export type RegioInhoud = {
  /** Naam van de gemeente of provincie, zoals ze in de tekst staat. */
  naam: string;
  kruimel: { naam: string; href?: string }[];
  oog: string;
  titel: React.ReactNode;
  intro: string;
  vinkjes: string[];
  voor: string;
  na: string;
  kortVraag: string;
  kortAntwoord: string;
  locatieZin: string;
  focusGemeente?: number;
  focusProvincie?: string;
  kaartTekst: React.ReactNode;
  telling: { naam: string; aantal: number }[];
  lokaalOog: string;
  lokaalTitel: React.ReactNode;
  lokaalIntro: string;
  secties: { titel: string; tekst: React.ReactNode }[];
  faqs: { q: string; a: string }[];
  gemeentesTitel: string;
  gemeentes: { naam: string; href?: string; km?: number }[];
};

const REGIO_CSS = `
  .rg-hero { padding: 150px 24px 88px; background: radial-gradient(700px 420px at 85% 30%, rgba(155,203,108,0.10), transparent 70%), #FFFFFF; }
  .rg-hero-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 56px; align-items: center; }
  .rg-hero .do-kruimel, .rg-hero .do-kruimel a { color: #545454; }
  .rg-hero .do-kruimel a:hover { color: #7AB54E; }
  .rg-oog { margin: 18px 0 14px; font: 700 12.5px var(--font-montserrat), system-ui, sans-serif; letter-spacing: .14em; text-transform: uppercase; color: #9BCB6C; }
  .rg-h1 { margin: 0; font: 800 clamp(1.9rem, 3.2vw, 2.75rem)/1.1 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.028em; color: #1A1A1A; text-wrap: balance; }
  .rg-h1 em { font-style: normal; color: #9BCB6C; }
  .rg-intro { margin: 20px 0 0; max-width: 560px; font: 400 17px/1.7 var(--font-inter), system-ui, sans-serif; color: #545454; text-wrap: pretty; }
  .rg-vink { list-style: none; margin: 24px 0 30px; padding: 0; display: grid; gap: 12px; }
  .rg-vink li { display: flex; align-items: flex-start; gap: 10px; font: 400 15.5px/1.5 var(--font-inter), system-ui, sans-serif; color: #1A1A1A; text-wrap: pretty; }
  .rg-vink i { flex: none; width: 22px; height: 22px; margin-top: 1px; border-radius: 50%; display: grid; place-items: center; background: #9BCB6C; color: #FFFFFF; }
  .rg-knoppen { display: flex; flex-wrap: wrap; gap: 12px; margin-bottom: 28px; }
  .rg-hero .do-knop-tel { background: #FFFFFF; color: #1A1A1A; border: 1px solid #CFE5B8; }
  .rg-hero .do-knop-tel:hover { border-color: #9BCB6C; background: #F2F8EC; }
  .rg-hero .do-knop-tel:focus-visible { outline: 2px solid #9BCB6C; outline-offset: 2px; }
  .rg-slider { overflow: hidden; border-radius: 18px; border: 1px solid #E5E7EB; box-shadow: 0 2px 16px rgba(0,0,0,0.07), 0 40px 80px -44px rgba(30,51,36,0.45); }
  .rg-slider-tip { display: flex; align-items: center; gap: 10px; margin-top: 12px; font: 400 13.5px var(--font-inter), system-ui, sans-serif; color: #545454; }
  .rg-slider-tip b { padding: 4px 9px; border-radius: 6px; background: #1A1A1A; color: #FFFFFF; font: 700 11.5px var(--font-montserrat), system-ui, sans-serif; }

  .rg-kort-sectie { padding: 0 24px 88px; background: #FFFFFF; }
  .rg-kort { max-width: 1100px; margin: 0 auto; overflow: hidden; border-radius: 18px; background: #FFFFFF; border: 1px solid #E5E7EB; border-top: 4px solid #9BCB6C; box-shadow: 0 2px 16px rgba(0,0,0,0.07); }
  .rg-kort-grid { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); }
  .rg-kort-tekst { padding: 40px; }
  .rg-kort-oog { display: flex; align-items: center; gap: 8px; margin: 0 0 14px; font: 700 12px var(--font-montserrat), system-ui, sans-serif; letter-spacing: .14em; text-transform: uppercase; color: #1A1A1A; }
  .rg-kort-oog i { width: 8px; height: 8px; border-radius: 50%; background: #9BCB6C; }
  .rg-kort h2 { margin: 0; font: 800 clamp(1.35rem, 2.1vw, 1.7rem)/1.2 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.02em; color: #1A1A1A; text-wrap: balance; }
  .rg-kort-tekst > p { margin: 14px 0 0; font: 400 16px/1.7 var(--font-inter), system-ui, sans-serif; color: #1A1A1A; text-wrap: pretty; }
  .rg-kort-loc { display: flex; gap: 10px; margin-top: 22px; padding-top: 18px; border-top: 1px solid #E5E7EB; font: 400 14.5px/1.55 var(--font-inter), system-ui, sans-serif; color: #545454; }
  .rg-kort-loc svg { flex: none; margin-top: 2px; color: #7AB54E; }
  .rg-vakken { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); background: #F7F8F6; border-left: 1px solid #E5E7EB; }
  .rg-vak { padding: 30px 26px; border-bottom: 1px solid #E5E7EB; }
  .rg-vak:nth-child(odd) { border-right: 1px solid #E5E7EB; }
  .rg-vak:nth-last-child(-n+2) { border-bottom: 0; }
  .rg-vak small { display: block; font: 600 11.5px var(--font-montserrat), system-ui, sans-serif; letter-spacing: .12em; text-transform: uppercase; color: #545454; }
  .rg-vak b { display: block; margin-top: 10px; font: 800 clamp(1.15rem, 1.7vw, 1.45rem)/1.2 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.02em; color: #1A1A1A; }
  .rg-vak span { display: block; margin-top: 6px; font: 400 13.5px/1.45 var(--font-inter), system-ui, sans-serif; color: #545454; }
  .rg-kort-voet { display: flex; flex-wrap: wrap; align-items: center; gap: 14px 28px; padding: 18px 40px; border-top: 1px solid #E5E7EB; }
  .rg-kort-voet a { font: 700 14.5px var(--font-montserrat), system-ui, sans-serif; color: #1A1A1A; text-decoration: none; background: linear-gradient(#9BCB6C, #9BCB6C) 0 100% / 100% 2px no-repeat; padding-bottom: 2px; transition: color .15s ease; }
  .rg-kort-voet a:hover { color: #7AB54E; }
  .rg-kort-voet a:focus-visible { outline: 2px solid #9BCB6C; outline-offset: 3px; border-radius: 2px; }
  .rg-kort-voet small { margin-left: auto; font: 400 13px var(--font-inter), system-ui, sans-serif; color: #8E8E89; }

  .rg-lokaal .do-p { margin-top: 16px; }
  .rg-acc a { color: #1A1A1A; font-weight: 500; text-decoration: none; background: linear-gradient(#9BCB6C, #9BCB6C) 0 100% / 100% 2px no-repeat; }
  .rg-acc a:hover { color: #7AB54E; }

  .rg-buren { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; max-width: 980px; margin: 0 auto; }
  .rg-buren a, .rg-buren span { display: inline-flex; align-items: center; gap: 6px; padding: 10px 16px; border-radius: 999px; background: #FFFFFF; border: 1px solid #E5E7EB; font: 600 14px var(--font-montserrat), system-ui, sans-serif; color: #1A1A1A; text-decoration: none; transition: border-color .15s ease, color .15s ease, transform .15s ease; }
  .rg-buren span { color: #545454; font-weight: 500; }
  .rg-buren a:hover { border-color: #9BCB6C; color: #7AB54E; transform: translateY(-1px); }
  .rg-buren a:focus-visible { outline: 2px solid #9BCB6C; outline-offset: 2px; }
  .rg-buren small { font: 400 12.5px var(--font-inter), system-ui, sans-serif; color: #8E8E89; }

  .rg-afs { padding: 88px 24px; background: #0B0F0C; text-align: center; }
  .rg-afs h2 { margin: 0; font: 800 clamp(1.6rem, 2.8vw, 2.2rem)/1.2 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.028em; color: #FFFFFF; text-wrap: balance; }
  .rg-afs h2 span { color: #9BCB6C; }
  .rg-afs > div > p { margin: 10px 0 28px; font: 400 16px var(--font-inter), system-ui, sans-serif; color: rgba(255,255,255,0.72); }
  .rg-afs form { display: flex; justify-content: center; gap: 12px; max-width: 720px; margin: 0 auto; }
  .rg-afs input { flex: 1; min-width: 0; height: 54px; padding: 0 16px; border-radius: 10px; border: 1px solid rgba(255,255,255,0.16); background: rgba(255,255,255,0.06); color: #FFFFFF; font: 400 16px var(--font-inter), system-ui, sans-serif; }
  .rg-afs input::placeholder { color: rgba(255,255,255,0.5); }
  .rg-afs input:focus { outline: none; border-color: #9BCB6C; }
  .rg-afs .do-knop { height: 54px; }
  .rg-afs-ok { color: #9BCB6C; font: 600 16px var(--font-inter), system-ui, sans-serif; }
  .rg-keur { display: flex; justify-content: center; flex-wrap: wrap; gap: 14px 36px; max-width: 900px; margin: 32px auto 0; padding-top: 24px; border-top: 1px solid rgba(255,255,255,0.1); }
  .rg-keur div { display: flex; align-items: center; gap: 10px; text-align: left; }
  .rg-keur i { width: 34px; height: 34px; border-radius: 9px; display: grid; place-items: center; background: rgba(155,203,108,0.14); color: #9BCB6C; font: 800 12px var(--font-montserrat), system-ui, sans-serif; font-style: normal; }
  .rg-keur b { display: block; font: 700 13.5px var(--font-montserrat), system-ui, sans-serif; color: #FFFFFF; }
  .rg-keur small { display: block; font: 400 12.5px var(--font-inter), system-ui, sans-serif; color: rgba(255,255,255,0.6); }
  .rg-afs-noot { margin: 18px 0 0; font: 400 12.5px var(--font-inter), system-ui, sans-serif; color: rgba(255,255,255,0.55); }

  @media (max-width: 960px) {
    .rg-hero { padding: 120px 16px 64px; }
    .rg-hero-grid { grid-template-columns: minmax(0, 1fr); gap: 36px; }
    .rg-kort-grid { grid-template-columns: minmax(0, 1fr); }
    .rg-vakken { border-left: 0; border-top: 1px solid #E5E7EB; }
    .rg-kort-sectie { padding: 0 16px 64px; }
  }
  @media (max-width: 640px) {
    .rg-kort-tekst { padding: 26px 22px; }
    .rg-vak { padding: 20px 18px; }
    .rg-kort-voet { padding: 16px 22px; }
    .rg-kort-voet small { margin-left: 0; }
    .rg-knoppen .do-knop { width: 100%; }
    .rg-afs { padding: 64px 16px; }
    .rg-afs form { flex-direction: column; }
  }
`;

async function verstuur(e: React.FormEvent<HTMLFormElement>, waar: string, zet: (s: "idle" | "sending" | "ok" | "error") => void) {
  e.preventDefault();
  zet("sending");
  const fd = new FormData(e.currentTarget);
  fd.set("dienst", "dakinspectie");
  fd.set("bericht", `Aanvraag gratis dakinspectie (regiopagina ${waar})`);
  try {
    const res = await fetch("/api/contact", { method: "POST", body: fd });
    zet(res.ok ? "ok" : "error");
  } catch {
    zet("error");
  }
}

/** Regiopagina (provincie of gemeente) in de opbouw van het voorbeeld, in de MOS-X-stijl. */
export default function RegioPagina({ r }: { r: RegioInhoud }) {
  const [openSectie, setOpenSectie] = useState<number | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [bezoekOpen, setBezoekOpen] = useState(false);
  const [belStatus, setBelStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [afsStatus, setAfsStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");

  return (
    <PageLayout>
      <style>{DIENST_CSS + COATING_CSS + REGIO_CSS}</style>

      {/* Hero */}
      <section className="rg-hero">
        <div className="do-wrap rg-hero-grid">
          <div>
            <BackLink href="/" />
            <p className="do-kruimel" style={{ marginTop: 16 }}>
              <Link href="/">Home</Link>
              {r.kruimel.map((k) => (
                <span key={k.naam} style={{ display: "contents" }}>
                  <ChevronRight size={13} color="#9BCB6C" />
                  {k.href ? <Link href={k.href}>{k.naam}</Link> : k.naam}
                </span>
              ))}
            </p>
            <p className="rg-oog">{r.oog}</p>
            <h1 className="rg-h1">{r.titel}</h1>
            <p className="rg-intro">{r.intro}</p>
            <ul className="rg-vink">
              {r.vinkjes.map((v) => <li key={v}><i><Check size={14} strokeWidth={3.2} /></i>{v}</li>)}
            </ul>
            <div className="rg-knoppen">
              <Link className="do-knop do-knop-g mx-glow" href="/#calculator">Bereken je prijs in 60 seconden<ChevronRight size={17} /></Link>
              <a className="do-knop do-knop-tel" href="tel:+32468352869"><Phone size={16} />+32 468 35 28 69</a>
            </div>
            <HeroVertrouwen />
          </div>
          <div>
            <div className="rg-slider">
              <BeforeAfterSlider beforeSrc={r.voor} afterSrc={r.na} borderRadius="0" aspectRatio="5/4" />
            </div>
            <p className="rg-slider-tip"><b>← Sleep →</b>Sleep over de foto en zie het dak voor en na</p>
          </div>
        </div>
      </section>

      {/* Kort antwoord */}
      <section className="rg-kort-sectie">
        <div className="rg-kort">
          <div className="rg-kort-grid">
            <div className="rg-kort-tekst">
              <p className="rg-kort-oog"><i aria-hidden="true" />Kort antwoord</p>
              <h2>{r.kortVraag}</h2>
              <p>{r.kortAntwoord}</p>
              <p className="rg-kort-loc"><MapPin size={17} />{r.locatieZin}</p>
            </div>
            <div className="rg-vakken">
              <div className="rg-vak"><small>Planning</small><b>Max. 2 weken</b><span>ook in het hoogseizoen</span></div>
              <div className="rg-vak"><small>Plaatsbezoek</small><b>Gratis</b><span>vrijblijvend, ook in {r.naam}</span></div>
              <div className="rg-vak"><small>Langere levensduur</small><b>Tot 15 jaar</b><span>met een MOS-MAX-dakcoating</span></div>
              <div className="rg-vak"><small>Garantie</small><b>10 jaar</b><span>op MOS-MAX, 5 jaar op MOS-PLUS</span></div>
            </div>
          </div>
          <div className="rg-kort-voet">
            <Link href="/diensten/dakcoating">Lees alles over MOS-MAX →</Link>
            <Link href="/#calculator">Bereken de prijs van je dak →</Link>
            <small>Prijzen op maat, na een gratis plaatsbezoek.</small>
          </div>
        </div>
      </section>

      {/* Werkgebied */}
      <WerkgebiedCheck focusGemeente={r.focusGemeente} focusProvincie={r.focusProvincie} tekst={r.kaartTekst} telling={r.telling} />

      {/* Donkere oproep */}
      <section className="rg-afs">
        <div>
          <h2>Zullen we naar je dak <span>in {r.naam}</span> kijken?</h2>
          <p>Laat je naam en nummer achter, dan bellen we je om een gratis dakinspectie te plannen.</p>
          {afsStatus === "ok" ? (
            <p className="rg-afs-ok" role="status">Bedankt! We bellen je snel.</p>
          ) : (
            <form onSubmit={(e) => verstuur(e, r.naam, setAfsStatus)}>
              <input name="voornaam" placeholder="Je naam" required autoComplete="name" aria-label="Je naam" />
              <input name="telefoon" type="tel" placeholder="Je telefoonnummer" required autoComplete="tel" aria-label="Je telefoonnummer" />
              <button type="submit" className="do-knop do-knop-g" disabled={afsStatus === "sending"}>
                {afsStatus === "sending" ? <Loader2 size={17} className="zk-spin" /> : <Phone size={17} />}Bel mij
              </button>
            </form>
          )}
          {afsStatus === "error" && <p className="rg-afs-noot" role="alert">Er ging iets mis. Bel ons gerust even.</p>}
          <div className="rg-keur">
            <div><i>VCA</i><span><b>VCA-gecertificeerd</b><small>Veilig werken op hoogte</small></span></div>
            <div><i>5,0</i><span><b>5,0 op Google</b><small>Beoordeeld door klanten</small></span></div>
            <div><i>tv</i><span><b>Bekend van VTM</b><small>Lifestyle &amp; Wonen</small></span></div>
          </div>
          <p className="rg-afs-noot">We bellen je om een gratis inspectie te plannen. Vrijblijvend. Door te versturen ga je akkoord met de <Link href="/privacyverklaring" style={{ color: "#9BCB6C" }}>privacyverklaring</Link>.</p>
        </div>
      </section>


      {/* Lokale uitleg + inspectiekaart */}
      <section className="do-sectie do-wit rg-lokaal">
        <div className="do-wrap dc-info">
          <div>
            <p className="do-oog">{r.lokaalOog}</p>
            <h2 className="do-h2">{r.lokaalTitel}</h2>
            <p className="do-p">{r.lokaalIntro}</p>
            <div className="dc-acc rg-acc">
              {r.secties.map((f, i) => {
                const open = openSectie === i;
                return (
                  <div key={f.titel} className={open ? "dc-acc-item open" : "dc-acc-item"}>
                    <button type="button" aria-expanded={open} onClick={() => setOpenSectie(open ? null : i)}>
                      {f.titel}
                      <ChevronDown size={20} className="do-pijl" aria-hidden="true" />
                    </button>
                    <div className="dc-acc-tekst"><div>{f.tekst}</div></div>
                  </div>
                );
              })}
            </div>
            <div className="dc-knoppen">
              <Link className="do-knop do-knop-g mx-glow" href="/#calculator">Bereken mijn richtprijs<ChevronRight size={17} /></Link>
              <button type="button" className="do-knop do-knop-licht" onClick={() => setBezoekOpen(true)}><CalendarCheck size={17} />Gratis plaatsbezoek</button>
            </div>
          </div>

          <aside className="dc-bel" aria-label="Vraag een gratis dakinspectie aan">
            <p className="dc-bel-oog">Gratis dakinspectie</p>
            <h3>Laat je dak gratis inspecteren.</h3>
            <p className="dc-bel-sub">We komen langs in {r.naam}, bekijken je dak en je krijgt een vaste prijs. Laat je naam en nummer achter, dan bellen we je.</p>
            {belStatus === "ok" ? (
              <p className="dc-bel-ok" role="status">Bedankt! We bellen je snel om je gratis dakinspectie in te plannen.</p>
            ) : (
              <form onSubmit={(e) => verstuur(e, r.naam, setBelStatus)}>
                <input name="voornaam" placeholder="Je naam" required autoComplete="name" aria-label="Je naam" />
                <input name="telefoon" type="tel" placeholder="Je telefoonnummer" required autoComplete="tel" aria-label="Je telefoonnummer" />
                <button type="submit" className="do-knop do-knop-g" disabled={belStatus === "sending"}>
                  {belStatus === "sending" ? <Loader2 size={17} className="zk-spin" /> : <CalendarCheck size={17} />}Vraag gratis inspectie aan
                </button>
                {belStatus === "error" && <p className="dc-bel-of" role="alert">Er ging iets mis. Bel ons gerust even.</p>}
              </form>
            )}
            <p className="dc-bel-of">of</p>
            <Link className="do-knop do-knop-d" href="/#calculator">Bereken je richtprijs<ChevronRight size={16} /></Link>
            <a className="dc-bel-tel" href="tel:+32468352869"><Phone size={15} />+32 468 35 28 69</a>
          </aside>
        </div>
      </section>

      {/* Reviews */}
      <SiteReviews />

      {/* FAQ */}
      <section className="do-sectie do-zacht">
        <div className="do-wrap">
          <div className="dc-mv-kop">
            <p className="do-oog">Veelgestelde vragen</p>
            <h2 className="do-h2">Dakreiniging in {r.naam}, <span>je vragen.</span></h2>
          </div>
          <div className="dc-mv">
            {r.faqs.map((f, i) => {
              const open = openFaq === i;
              return (
                <div key={f.q} className={open ? "dc-mv-item open" : "dc-mv-item"}>
                  <button type="button" aria-expanded={open} onClick={() => setOpenFaq(open ? null : i)}>
                    <span className="dc-mv-q">{f.q}</span>
                    <span className="dc-mv-plus" aria-hidden="true" />
                  </button>
                  <div className="dc-acc-tekst"><div><p className="dc-faq-p">{f.a}</p></div></div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gemeentes */}
      <section className="do-sectie do-wit">
        <div className="do-wrap">
          <div className="dc-mv-kop">
            <p className="do-oog">Werkgebied</p>
            <h2 className="do-h2">{r.gemeentesTitel}</h2>
          </div>
          <div className="rg-buren">
            {r.gemeentes.map((g) => g.href
              ? <Link key={g.naam} href={g.href}>{g.naam}{g.km !== undefined && <small>{g.km === 0 ? "thuisbasis" : `${g.km} km`}</small>}</Link>
              : <span key={g.naam}>{g.naam}{g.km !== undefined && <small>{g.km === 0 ? "thuisbasis" : `${g.km} km`}</small>}</span>)}
          </div>
        </div>
      </section>

      {/* Richtprijs */}
      <section className="do-sectie do-zacht dc-eind-sectie">
        <div className="do-wrap">
          <div className="dc-eind">
            <div className="dc-eind-tekst">
              <p className="do-oog">Klaar in 60 seconden</p>
              <h2>Wat kost het <span>voor jouw dak?</span></h2>
              <p className="dc-eind-p">Bereken online meteen je richtprijs. Gratis en vrijblijvend.</p>
              <ul className="dc-eind-lijst">
                <li><Check size={15} strokeWidth={3} aria-hidden="true" />Vaste prijs, geen verrassingen</li>
                <li><Check size={15} strokeWidth={3} aria-hidden="true" />Gratis plaatsbezoek in {r.naam}</li>
                <li><Check size={15} strokeWidth={3} aria-hidden="true" />10 jaar garantie op MOS-MAX</li>
              </ul>
              <div className="dc-eind-knoppen">
                <Link className="do-knop do-knop-g mx-glow dc-eind-hoofd" href="/#calculator">Bereken mijn richtprijs<ChevronRight size={18} /></Link>
                <button type="button" className="do-knop do-knop-d" onClick={() => setBezoekOpen(true)}><CalendarCheck size={17} />Gratis plaatsbezoek</button>
              </div>
            </div>
            <div className="dc-eind-media">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="dc-eind-foto" src="/images/IMG_4584 Vooraanzicht dakcoating.JPEG" alt="Woning met een vers behandeld dak" loading="lazy" decoding="async" />
            </div>
          </div>
        </div>
      </section>

      <PlaatsbezoekModal open={bezoekOpen} onClose={() => setBezoekOpen(false)} defaultDienst="Dakreiniging" bron={`Regiopagina ${r.naam}`} />
    </PageLayout>
  );
}
