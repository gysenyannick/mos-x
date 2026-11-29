"use client";

import { useState } from "react";
import Link from "next/link";
import { CalendarCheck, Check, ChevronRight, MessageCircle, X } from "lucide-react";
import BackLink from "@/components/back-link";
import PageLayout from "@/components/page-layout";
import HeroVertrouwen from "@/components/hero-vertrouwen";
import SiteReviews from "@/components/site-reviews";
import { PlaatsbezoekModal } from "@/components/plaatsbezoek-modal";
import { DIENST_CSS } from "@/components/dienst-stijl";

type Hoofdstuk = {
  oog: string;
  titel: string;
  groen: string;
  beeld?: string;
  video?: string;
  poster?: string;
  alt: string;
  label?: string;
  tekst: string[];
  problemen?: string[];
  slot?: string;
};

const hoofdstukken: Hoofdstuk[] = [
  {
    oog: "Het begin",
    titel: "Een jonge ondernemer",
    groen: "met een duidelijk plan.",
    beeld: "/images/yannick-op-dak-srgb.JPEG",
    alt: "Yannick Gysen, oprichter van MOS-X, op een dak",
    tekst: [
      "Yannick wilde altijd al ondernemer worden. Als kind had hij grote plannen, en als jonge gast was hij voortdurend met iets eigens bezig.",
      "Met zijn technische achtergrond zag hij wat veel anderen over het hoofd zagen: daken die te vroeg vervangen werden, terwijl ze met het juiste onderhoud nog jaren mee konden.",
      "Onderhouden is overhouden. Dat inzicht werd de basis van alles.",
    ],
  },
  {
    oog: "Wat er misliep",
    titel: "Wat klanten",
    groen: "echt nodig hadden.",
    beeld: "/images/Goot voor.JPEG",
    alt: "Mos en vuil tussen dakpannen en in de goot",
    tekst: ["Wie rondkeek in de sector, zag telkens dezelfde problemen."],
    problemen: [
      "Offertes die blijven liggen",
      "Te hoge druk, beschadigde pannen",
      "Geen of de verkeerde behandeling",
      "Slordig werk, geen nazorg",
    ],
    slot: "Klanten wilden gewoon eerlijk advies, een vaste prijs en iemand die doet wat hij belooft.",
  },
  {
    oog: "MOS‑X is geboren",
    titel: "Eén vak,",
    groen: "tot in de puntjes.",
    video: "/videos/Dakreiniging_yannick.mp4",
    poster: "/images/dakreiniging-dienst-poster.jpg",
    alt: "Video van een dakreiniging door MOS-X",
    tekst: [
      "Zo ontstond MOS‑X: een specialist in dakonderhoud. Daken reinigen, beschermen en onderhouden. Dat is ons vak, en daar gaan we volledig voor.",
      "Wat ons drijft, is eenvoudig. Eerlijk advies, ook als je minder nodig hebt dan je dacht. Een prijs die vooraf vastligt. En afspraken die we nakomen, tot de laatste pan.",
    ],
  },
  {
    oog: "Groeien",
    titel: "Kwaliteit bewaken",
    groen: "terwijl we groeien.",
    beeld: "/images/yannick-hero-poster.jpg",
    alt: "De bestelwagen van MOS-X bij een werf",
    tekst: [
      "Groeien zonder dat de kwaliteit verwatert, is de echte uitdaging. Daarom werkt elk dak bij MOS‑X volgens dezelfde vaste werkwijze, afgestemd op het materiaal en de staat van dat dak.",
      "Wordt het druk, dan werken we enkel met vakmensen die we vertrouwen. We zijn VCA-gecertificeerd, de zaakvoerder staat zelf mee op het dak, en jij houdt één vast aanspreekpunt.",
    ],
  },
  {
    oog: "Technologie",
    titel: "Slim werken,",
    groen: "sneller geholpen.",
    beeld: "/images/IMG_5942.JPEG",
    alt: "Een dak met oranje pannen wordt gereinigd, van bovenaf gezien",
    tekst: [
      "We investeren volop in technologie en AI. Niet om het persoonlijke contact te vervangen, maar om je sneller te helpen.",
      "Je berekent online in 60 seconden een richtprijs, ziet je dak in een nieuwe kleur op een foto van je eigen woning en krijgt via WhatsApp snel antwoord. Geen offertes die blijven liggen.",
    ],
  },
  {
    oog: "Onze belofte",
    titel: "Dezelfde belofte",
    groen: "als op dag één.",
    beeld: "/images/Lichtaart - After.png",
    alt: "Woning met een verzorgd dak na de werken",
    tekst: [
      "Onze ambitie is groot: MOS‑X uitbouwen tot dé referentie in dakonderhoud in Vlaanderen.",
      "Maar groeien doen we enkel als de service mee kan groeien. Elke klant moet hetzelfde gevoel hebben als bij onze allereerste klus: een verzorgd dak, en de zekerheid dat alles klopt.",
    ],
  },
];

const realisaties = [
  { beeld: "/images/herentals-na.png", plaats: "Herentals" },
  { beeld: "/images/olen-na.png", plaats: "Olen" },
  { beeld: "/images/koningshooikt-na.jpg", plaats: "Koningshooikt" },
  { beeld: "/images/Na bevel.jpg", plaats: "Bevel" },
];

const CSS = `
  /* Hero */
  .ol-hero { padding-bottom: 120px; }
  .ol-hero::after { display: none !important; }
  .ol-hero-bg { position: absolute; inset: 0; z-index: -1; pointer-events: none;
    background: radial-gradient(640px 420px at 88% 30%, rgba(155,203,108,0.22), transparent 70%), radial-gradient(520px 380px at 8% 100%, rgba(155,203,108,0.10), transparent 70%),
      linear-gradient(90deg, #0B0F0C 0%, rgba(11,15,12,0.94) 45%, rgba(11,15,12,0.55) 100%), url("/images/IMG_4496.JPEG") right center / cover no-repeat; }
  .ol-hero-bg::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 1px; background: linear-gradient(90deg, transparent, rgba(155,203,108,0.6), transparent); }
  .ol-hero-grid { display: block; }
  @media (max-width: 1024px) { .ol-hero-bg { background: radial-gradient(520px 380px at 90% 10%, rgba(155,203,108,0.18), transparent 70%), linear-gradient(180deg, rgba(11,15,12,0.9) 0%, rgba(11,15,12,0.96) 60%, #0B0F0C 100%), url("/images/IMG_4496.JPEG") center / cover no-repeat; } }
  .ol-hero .do-hero-tekst { max-width: 680px; }
  .ol-h1 { font-size: clamp(2.4rem, 4.4vw, 3.7rem) !important; line-height: 1.04 !important; }
  .ol-h1 span { display: block; color: #9BCB6C; }
  .ol-hero .do-p { max-width: 540px; text-wrap: balance; }
  .ol-hero-foto { position: relative; isolation: isolate; }
  .ol-hero-foto::before { content: ""; position: absolute; inset: -14%; z-index: -1; border-radius: 50%; background: radial-gradient(circle, rgba(155,203,108,0.2) 0%, rgba(155,203,108,0.06) 45%, transparent 70%); filter: blur(26px); }
  .ol-hero-foto img { display: block; width: 100%; aspect-ratio: 4 / 3.3; object-fit: cover; object-position: center 30%; border-radius: 22px;
    box-shadow: 0 0 0 1.5px rgba(155,203,108,0.85), 0 0 18px 2px rgba(155,203,108,0.45), 0 0 48px 6px rgba(155,203,108,0.22), 0 40px 80px -36px rgba(0,0,0,0.8); }
  .ol-label { position: absolute; left: 16px; bottom: 16px; display: inline-flex; align-items: center; gap: 9px; padding: 8px 13px; border-radius: 10px;
    background: rgba(11,15,12,0.8); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); font: 700 13px/1.25 var(--font-montserrat), system-ui, sans-serif; color: #FFFFFF; white-space: nowrap; }
  .ol-label::before { content: ""; width: 7px; height: 7px; border-radius: 50%; background: #9BCB6C; box-shadow: 0 0 0 3px rgba(155,203,108,0.28); }
  .ol-label small { display: block; font: 500 11.5px var(--font-inter), system-ui, sans-serif; color: #9BCB6C; }

  /* Bewijs */
  .ol-bewijs { position: relative; overflow: hidden; }
  .ol-bewijs-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 24px; }
  .ol-kaarten { display: grid; gap: 24px; }
  .ol-kaart { padding: 34px 36px 32px; border-radius: 20px; }
  .ol-kaart-g { background: radial-gradient(420px 240px at 100% 0%, rgba(255,255,255,0.22), transparent 70%), #9BCB6C; box-shadow: 0 30px 60px -36px rgba(122,181,78,0.9); }
  .ol-kaart-l { background: #FFFFFF; border: 1px solid #E5E7EB; box-shadow: 0 2px 16px rgba(0,0,0,0.07); }
  .ol-kaart-g .do-oog { color: rgba(11,15,12,0.62); }
  .ol-groot { margin: 0; font: 800 clamp(3.4rem, 6.5vw, 5.2rem)/0.95 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.045em; color: #0B0F0C; }
  .ol-sub { margin: 10px 0 0; font: 800 21px/1.25 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.02em; color: #0B0F0C; }
  .ol-middel { margin: 0; font: 800 clamp(1.8rem, 3vw, 2.4rem)/1.08 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.028em; color: #1A1A1A; }
  .ol-middel span { color: #9BCB6C; }
  .ol-uitleg { margin: 12px 0 0; max-width: 440px; font: 400 15.5px/1.6 var(--font-inter), system-ui, sans-serif; color: #545454; text-wrap: balance; }
  .ol-bewijs-foto { position: relative; border-radius: 20px; overflow: hidden; min-height: 400px; box-shadow: 0 2px 16px rgba(0,0,0,0.07), 0 40px 80px -40px rgba(30,51,36,0.5); }
  .ol-bewijs-foto img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }

  /* Verhaal als tijdlijn */
  .ol-verhaal { position: relative; overflow: hidden; padding: 104px 0 64px;
    background: radial-gradient(700px 520px at 0% 12%, rgba(155,203,108,0.08), transparent 70%), radial-gradient(700px 520px at 100% 48%, rgba(155,203,108,0.07), transparent 70%), radial-gradient(700px 520px at 0% 86%, rgba(155,203,108,0.07), transparent 70%), linear-gradient(180deg, #F7F8F6 0%, #FFFFFF 50%, #F7F8F6 100%); }
  .ol-verhaal::before { content: ""; position: absolute; inset: 0; background: repeating-linear-gradient(180deg, transparent 0 39px, rgba(155,203,108,0.06) 39px 40px); pointer-events: none;
    -webkit-mask-image: linear-gradient(180deg, transparent 0%, #000 12%, transparent 40%, #000 62%, transparent 92%); mask-image: linear-gradient(180deg, transparent 0%, #000 12%, transparent 40%, #000 62%, transparent 92%); }
  .ol-verhaal-kop { position: relative; max-width: 620px; margin: 0 auto 72px; text-align: center; }
  .ol-verhaal-kop .do-h2 span { display: block; }
  .ol-verhaal-kop p.ol-intro { margin: 16px auto 0; max-width: 520px; font: 400 17px/1.7 var(--font-inter), system-ui, sans-serif; color: #545454; text-wrap: balance; }
  .ol-lijn { position: relative; }
  .ol-lijn::before { content: ""; position: absolute; top: 0; bottom: 0; left: 50%; width: 2px; transform: translateX(-50%); background: linear-gradient(180deg, rgba(155,203,108,0) 0%, rgba(155,203,108,0.55) 6%, rgba(155,203,108,0.55) 94%, rgba(155,203,108,0) 100%); }
  .ol-stap { position: relative; display: grid; grid-template-columns: minmax(0, 1fr) 96px minmax(0, 1fr); align-items: center; padding: 40px 0; }
  .ol-nr { grid-column: 2; grid-row: 1; justify-self: center; position: relative; z-index: 1; width: 52px; height: 52px; border-radius: 50%; display: grid; place-items: center;
    background: #0B0F0C; color: #9BCB6C; font: 800 15px var(--font-montserrat), system-ui, sans-serif; letter-spacing: .02em; box-shadow: 0 0 0 6px #FFFFFF, 0 0 0 7px rgba(155,203,108,0.45), 0 12px 24px -10px rgba(11,15,12,0.5); }
  .ol-stap-tekst { grid-row: 1; }
  .ol-stap-beeld { grid-row: 1; position: relative; }
  .ol-stap:nth-child(odd) .ol-stap-tekst { grid-column: 1; padding-right: 8px; }
  .ol-stap:nth-child(odd) .ol-stap-beeld { grid-column: 3; }
  .ol-stap:nth-child(even) .ol-stap-tekst { grid-column: 3; padding-left: 8px; }
  .ol-stap:nth-child(even) .ol-stap-beeld { grid-column: 1; }
  .ol-stap .do-h2 { margin-bottom: 18px; }
  .ol-stap .do-h2 span { display: block; }
  .ol-stap-tekst p:not(.do-oog) { margin: 0 0 14px; max-width: 520px; font: 400 16.5px/1.72 var(--font-inter), system-ui, sans-serif; color: #545454; text-wrap: balance; }
  .ol-stap-tekst p:not(.do-oog):last-child { margin-bottom: 0; }
  .ol-stap-beeld img, .ol-stap-beeld video { display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; border-radius: 20px; background: #E8EDE2; box-shadow: 0 2px 16px rgba(0,0,0,0.07), 0 36px 70px -40px rgba(30,51,36,0.55); }
  .ol-dit { position: absolute; z-index: 2; left: -18px; top: -30px; display: grid; grid-template-columns: auto; padding: 10px 16px 10px 14px; border-radius: 12px; background: #0B0F0C; box-shadow: 0 16px 30px -14px rgba(11,15,12,0.6); transform: rotate(-3deg); }
  .ol-dit b { font: 800 17px/1.15 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.02em; color: #FFFFFF; }
  .ol-dit small { font: 500 12px/1.3 var(--font-inter), system-ui, sans-serif; color: #9BCB6C; }
  .ol-dit svg { position: absolute; left: calc(100% - 30px); top: 22px; width: 92px; height: 54px; transform: rotate(8deg); }
  .ol-problemen { margin: 6px 0 18px; padding: 0; list-style: none; display: grid; grid-template-columns: minmax(0, 1fr); gap: 8px; max-width: 440px; }
  .ol-problemen li { display: flex; align-items: center; gap: 10px; padding: 11px 14px; border-radius: 12px; background: #FFFFFF; border: 1px solid #E5E7EB; font: 600 14px/1.35 var(--font-inter), system-ui, sans-serif; color: #1A1A1A; }
  .ol-problemen svg { flex: none; width: 20px; height: 20px; padding: 4px; border-radius: 50%; background: #F1F2EF; color: #8E8E89; }
  .ol-slotzin { font-weight: 600 !important; color: #1A1A1A !important; }

  /* Realisaties */
  .ol-real-kop { display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; margin-bottom: 28px; }
  .ol-real-kop a { flex: none; font: 700 15px var(--font-montserrat), system-ui, sans-serif; color: #7AB54E; text-decoration: none; transition: color .2s ease; }
  .ol-real-kop a:hover { color: #1A1A1A; }
  .ol-real-kop a:focus-visible { outline: 2px solid #9BCB6C; outline-offset: 3px; border-radius: 4px; }
  .ol-real-rij { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 18px; }
  .ol-real-kaart { position: relative; display: block; aspect-ratio: 4 / 5; border-radius: 16px; overflow: hidden; text-decoration: none; box-shadow: 0 2px 16px rgba(0,0,0,0.07); transition: transform .25s ease, box-shadow .25s ease; }
  .ol-real-kaart:hover { transform: translateY(-4px); box-shadow: 0 2px 16px rgba(0,0,0,0.07), 0 28px 50px -28px rgba(26,26,26,0.5); }
  .ol-real-kaart:active { transform: translateY(-1px); }
  .ol-real-kaart:focus-visible { outline: 2px solid #9BCB6C; outline-offset: 3px; }
  .ol-real-kaart img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transition: transform .5s ease; }
  .ol-real-kaart:hover img { transform: scale(1.05); }
  .ol-real-kaart::after { content: ""; position: absolute; inset: 45% 0 0; background: linear-gradient(to top, rgba(8,12,9,0.85), transparent); }
  .ol-real-kaart span { position: absolute; z-index: 1; left: 18px; right: 18px; bottom: 16px; color: #FFFFFF; font: 800 18px var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.015em; }
  .ol-real-kaart small { display: block; margin-top: 2px; font: 500 13px var(--font-inter), system-ui, sans-serif; color: #9BCB6C; }

  /* Afsluiter */
  .ol-slot { display: flex; align-items: center; justify-content: space-between; gap: 40px; padding: 44px 48px; border-radius: 24px; color: #FFFFFF;
    background: radial-gradient(520px 320px at 0% 100%, rgba(155,203,108,0.16), transparent 70%), linear-gradient(160deg, #1E3324 0%, #0B0F0C 75%);
    border: 1px solid rgba(155,203,108,0.3); box-shadow: 0 2px 16px rgba(0,0,0,0.07), 0 40px 80px -36px rgba(11,15,12,0.65); }
  .ol-slot .do-h2 { color: #FFFFFF; margin-bottom: 12px; }
  .ol-slot p.ol-slot-p { margin: 0 0 18px; max-width: 520px; font: 400 16.5px/1.65 var(--font-inter), system-ui, sans-serif; color: rgba(255,255,255,0.75); text-wrap: balance; }
  .ol-slot ul { display: flex; flex-wrap: wrap; gap: 10px 22px; margin: 0; padding: 0; list-style: none; }
  .ol-slot li { display: inline-flex; align-items: center; gap: 10px; font: 500 15px var(--font-inter), system-ui, sans-serif; color: #FFFFFF; }
  .ol-slot li svg { flex: none; width: 22px; height: 22px; padding: 4px; border-radius: 50%; background: #9BCB6C; color: #FFFFFF; }
  .ol-slot-knoppen { display: flex; flex-direction: column; gap: 10px; flex: none; }

  @media (prefers-reduced-motion: reduce) { .ol-stap-beeld video { display: none; } }
  @media (max-width: 1024px) {
    .ol-hero-grid, .ol-bewijs-grid { grid-template-columns: minmax(0, 1fr); gap: 44px; }
    .ol-bewijs-foto { min-height: 320px; }
    .ol-lijn::before { left: 25px; }
    .ol-stap { grid-template-columns: 52px minmax(0, 1fr); column-gap: 24px; row-gap: 24px; padding: 28px 0; align-items: start; }
    .ol-nr { grid-column: 1 !important; grid-row: 1; }
    .ol-stap .ol-stap-tekst { grid-column: 2 !important; grid-row: 1; padding: 0 !important; }
    .ol-stap .ol-stap-beeld { grid-column: 2 !important; grid-row: 2; }
    .ol-real-rij { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .ol-slot { flex-direction: column; align-items: stretch; padding: 36px 28px; }
  }
  @media (max-width: 640px) {
    .ol-hero .do-oog { font-size: 10.5px; letter-spacing: .06em; }
    .ol-kaart { padding: 28px 24px 26px; }
    .ol-verhaal { padding: 80px 0 40px; }
    .ol-verhaal-kop { margin-bottom: 40px; }
    .ol-lijn::before { left: 19px; }
    .ol-stap { grid-template-columns: 40px minmax(0, 1fr); column-gap: 16px; }
    .ol-nr { width: 40px; height: 40px; font-size: 13px; box-shadow: 0 0 0 5px #FFFFFF, 0 0 0 6px rgba(155,203,108,0.45); }
    .ol-dit { left: 8px; top: -22px; padding: 8px 13px 8px 12px; }
    .ol-dit b { font-size: 15px; }
    .ol-dit svg { width: 70px; height: 42px; top: 18px; }
    .ol-label { left: 12px; bottom: 12px; right: 12px; width: fit-content; font-size: 12px; white-space: normal; }
    .ol-real-kop { flex-direction: column; align-items: flex-start; }
    .ol-real-rij { gap: 12px; }
    .ol-real-kaart span { left: 12px; bottom: 12px; font-size: 15.5px; }
    .ol-slot { padding: 30px 20px; }
    .ol-slot-knoppen .do-knop { width: 100%; justify-content: center; }
  }
`;

export default function OverOnsPage() {
  const [bezoekOpen, setBezoekOpen] = useState(false);

  return (
    <PageLayout>
      <style>{DIENST_CSS + CSS}</style>

      {/* Hero */}
      <section className="do-hero ol-hero">
        <span className="ol-hero-bg" aria-hidden="true" />
        <div className="do-wrap ol-hero-grid">
          <div className="do-hero-tekst">
            <BackLink href="/" dark />
            <p className="do-kruimel"><Link href="/">Home</Link><ChevronRight size={13} color="#9BCB6C" />Over ons</p>
            <p className="do-oog">Over MOS&#8209;X</p>
            <h1 className="do-h1 ol-h1">Wij houden je dak <span>in topconditie.</span></h1>
            <p className="do-p">MOS&#8209;X reinigt, beschermt en onderhoudt daken in Antwerpen, Limburg en Vlaams&#8209;Brabant. Zodat je dak jaren langer meegaat, en jij er geen omkijken meer naar hebt.</p>
            <div className="do-hero-knoppen">
              <button type="button" className="do-knop do-knop-g mx-glow" onClick={() => setBezoekOpen(true)}>Plan een gratis plaatsbezoek<ChevronRight size={17} /></button>
              <a className="do-knop do-knop-d" href="https://wa.me/32468352869" target="_blank" rel="noopener noreferrer"><MessageCircle size={17} />Vraag het via WhatsApp</a>
            </div>
            <HeroVertrouwen />
          </div>
        </div>
      </section>

      {/* Bewijs */}
      <section className="do-sectie do-wit ol-bewijs" aria-label="MOS-X in het kort">
        <div className="do-wrap ol-bewijs-grid">
          <div className="ol-kaarten">
            <div className="ol-kaart ol-kaart-g">
              <p className="do-oog">Klanten</p>
              <p className="ol-groot">5,0</p>
              <p className="ol-sub">op Google, alle reviews 5 sterren</p>
            </div>
            <div className="ol-kaart ol-kaart-l">
              <p className="do-oog">Bekend van tv</p>
              <p className="ol-middel">vtm <span>Lifestyle &amp; Wonen</span></p>
              <p className="ol-uitleg">MOS&#8209;X kwam in beeld op vtm Lifestyle &amp; Wonen. Een mooie erkenning voor ons vak.</p>
            </div>
          </div>
          <div className="ol-bewijs-foto">
            <img src="/images/16.JPEG" alt="Een woning met een behandeld dak en de bestelwagen van MOS-X" loading="lazy" />
          </div>
        </div>
      </section>

      {/* Het verhaal als tijdlijn */}
      <section className="ol-verhaal" aria-labelledby="verhaal-titel">
        <div className="do-wrap">
          <div className="ol-verhaal-kop">
            <p className="do-oog">Ons verhaal</p>
            <h2 id="verhaal-titel" className="do-h2">Van één idee <span>tot MOS&#8209;X.</span></h2>
            <p className="ol-intro">Hoe een jonge ondernemer met een technische achtergrond een specialist in dakonderhoud uitbouwde.</p>
          </div>
          <ol className="ol-lijn" style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {hoofdstukken.map((h, i) => (
              <li key={h.oog} className="ol-stap">
                <span className="ol-nr" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <div className="ol-stap-tekst">
                  <p className="do-oog">{h.oog}</p>
                  <h3 className="do-h2">{h.titel} <span>{h.groen}</span></h3>
                  {h.tekst.map((t) => <p key={t}>{t}</p>)}
                  {h.problemen && (
                    <ul className="ol-problemen">
                      {h.problemen.map((p) => <li key={p}><X strokeWidth={3} aria-hidden="true" />{p}</li>)}
                    </ul>
                  )}
                  {h.slot && <p className="ol-slotzin">{h.slot}</p>}
                </div>
                <div className="ol-stap-beeld">
                  {h.video
                    ? <video src={h.video} poster={h.poster} autoPlay muted loop playsInline preload="metadata" aria-label={h.alt} />
                    : <img src={h.beeld} alt={h.alt} loading="lazy" />}
                  {i === 0 && (
                    <span className="ol-dit">
                      <svg viewBox="0 0 120 70" aria-hidden="true"><path d="M6 10 C 40 4, 78 14, 98 52" fill="none" stroke="#9BCB6C" strokeWidth="3.5" strokeLinecap="round" /><path d="M86 46 L99 55 L102 39" fill="none" stroke="#9BCB6C" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      <b>Dit is Yannick</b>
                      <small>Oprichter &amp; zaakvoerder</small>
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Realisaties */}
      <section className="do-sectie do-zacht">
        <div className="do-wrap">
          <div className="ol-real-kop">
            <div>
              <p className="do-oog">Realisaties</p>
              <h2 className="do-h2">Echte daken, <span>echte resultaten.</span></h2>
            </div>
            <Link href="/realisaties">Bekijk alle realisaties ›</Link>
          </div>
          <div className="ol-real-rij">
            {realisaties.map((r) => (
              <Link key={r.plaats} className="ol-real-kaart" href="/realisaties">
                <img src={encodeURI(r.beeld)} alt={`Dak in ${r.plaats} na de werken van MOS-X`} loading="lazy" />
                <span>{r.plaats}<small>Bekijk voor en na</small></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <SiteReviews />

      {/* Afsluiter */}
      <section className="do-sectie do-wit">
        <div className="do-wrap">
          <div className="ol-slot">
            <div>
              <p className="do-oog">Gratis plaatsbezoek</p>
              <h2 className="do-h2">Ontmoet ons <span>ter plaatse.</span></h2>
              <p className="ol-slot-p">We komen langs en zeggen je eerlijk wat je dak nodig heeft, en wat niet.</p>
              <ul>
                <li><Check strokeWidth={3} aria-hidden="true" />Vrijblijvend</li>
                <li><Check strokeWidth={3} aria-hidden="true" />Snel antwoord</li>
                <li><Check strokeWidth={3} aria-hidden="true" />Vaste prijs als je doorgaat</li>
              </ul>
            </div>
            <div className="ol-slot-knoppen">
              <button type="button" className="do-knop do-knop-g mx-glow" onClick={() => setBezoekOpen(true)}><CalendarCheck size={17} />Plan een gratis plaatsbezoek</button>
              <a className="do-knop do-knop-d" href="https://wa.me/32468352869" target="_blank" rel="noopener noreferrer"><MessageCircle size={17} />Vraag het via WhatsApp</a>
            </div>
          </div>
        </div>
      </section>

      <PlaatsbezoekModal open={bezoekOpen} onClose={() => setBezoekOpen(false)} bron="Over ons pagina" />
    </PageLayout>
  );
}
