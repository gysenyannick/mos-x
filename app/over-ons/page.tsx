"use client";

import { useState } from "react";
import Link from "next/link";
import { CalendarCheck, Check, ChevronRight, MessageCircle } from "lucide-react";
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
  onderschrift: string;
  tekst: string[];
  lijst?: string[];
  naLijst?: string[];
};

const hoofdstukken: Hoofdstuk[] = [
  {
    oog: "Het begin",
    titel: "Een jonge ondernemer",
    groen: "met een duidelijk plan.",
    beeld: "/images/IMG_5898.JPEG",
    alt: "Yannick reinigt een dak met oranje dakpannen",
    onderschrift: "Werk waar je trots op kunt zijn. Daar begon het.",
    tekst: [
      "Yannick wilde altijd al ondernemer worden. Als kind had hij grote plannen, en als jonge gast was hij voortdurend met iets eigens bezig.",
      "Met zijn technische achtergrond zag hij wat veel anderen over het hoofd zagen: daken die te vroeg vervangen werden, terwijl ze met het juiste onderhoud nog jaren mee konden. Onderhouden is overhouden. Dat inzicht werd de basis van alles.",
      "Via iemand uit het vak kwam hij in contact met dakonderhoud. Hij zag meteen de kans. Dit werd zijn vak.",
    ],
  },
  {
    oog: "Wat er misliep",
    titel: "Wat klanten",
    groen: "echt nodig hadden.",
    beeld: "/images/yannick-werk.png",
    alt: "Een dak wordt gereinigd",
    onderschrift: "Een plaatsbezoek is een gesprek, geen verkooppraatje.",
    tekst: ["Wie rondkeek in de sector, zag telkens dezelfde problemen:"],
    lijst: [
      "Offertes die weken bleven liggen, of nooit kwamen.",
      "Een verkeerde reinigingstechniek, waardoor dakpannen beschadigd raakten.",
      "Geen of een foute behandeling, waardoor het mos snel terug was.",
      "Slordige afwerking en een werf die niet werd opgeruimd.",
      "Prijzen die achteraf stegen en afspraken die niet werden nagekomen.",
      "Na de werken niemand meer bereikbaar.",
    ],
    naLijst: ["Klanten wilden iets eenvoudigs: snel een duidelijke offerte, eerlijk advies over wat hun dak nodig heeft, en iemand die doet wat hij belooft."],
  },
  {
    oog: "MOS‑X is geboren",
    titel: "Eén vak,",
    groen: "tot in de puntjes.",
    video: "/videos/Dakreiniging_yannick.mp4",
    poster: "/images/dakreiniging-dienst-poster.jpg",
    alt: "Video van een dakreiniging door MOS-X",
    onderschrift: "Specialist in dakonderhoud.",
    tekst: [
      "Zo ontstond MOS‑X: een specialist in dakonderhoud. Daken reinigen, beschermen en onderhouden. Dat is ons vak, en daar gaan we volledig voor.",
      "Voor elk type dak werkten we een eigen aanpak uit: een dakreiniging met antimosbehandeling, MOS‑PLUS voor nieuwere daken, MOS‑MAX voor daken die een nieuwe beschermlaag nodig hebben, en MOS‑CARE om je dak daarna verzorgd te houden.",
      "Wat ons drijft, is eenvoudig. Eerlijk advies, ook als je minder nodig hebt dan je dacht. Een prijs die vooraf vastligt. En afspraken die we nakomen, tot de laatste pan.",
    ],
  },
  {
    oog: "Groeien",
    titel: "Kwaliteit bewaken",
    groen: "terwijl we groeien.",
    beeld: "/images/yannick-hero-poster.jpg",
    alt: "De bestelwagen van MOS-X bij een werf",
    onderschrift: "Elke werf volgens dezelfde werkwijze.",
    tekst: [
      "Groeien is makkelijk. Groeien zonder dat de kwaliteit verwatert, is de echte uitdaging. Daarom werkt elk dak bij MOS‑X volgens dezelfde vaste werkwijze, afgestemd op het materiaal en de staat van dat dak.",
      "Wordt het druk, dan werken we enkel met vakmensen die we vertrouwen en die dezelfde aanpak volgen. We zijn VCA-gecertificeerd, en de zaakvoerder staat nog altijd zelf mee op het dak.",
      "Voor jou verandert er niets: je hebt één vast aanspreekpunt, van de eerste vraag tot na de werken.",
    ],
  },
  {
    oog: "Technologie",
    titel: "Slim werken,",
    groen: "sneller geholpen.",
    beeld: "/images/dak-antraciet-bestelwagen.webp",
    alt: "Een gecoat dak van bovenaf gezien",
    onderschrift: "Sneller duidelijkheid, minder wachten.",
    tekst: [
      "We investeren volop in technologie en AI. Niet om het persoonlijke contact te vervangen, maar om je sneller en beter te helpen.",
      "Op onze website bereken je in 60 seconden een richtprijs, en zie je op een foto van je eigen woning hoe je dak eruitziet in een nieuwe kleur. Vragen beantwoorden we snel via WhatsApp, ook met foto's van je dak.",
      "Geen offertes meer die blijven liggen, wel snel duidelijkheid. Zo hoort dakonderhoud vandaag te werken.",
    ],
  },
  {
    oog: "Onze belofte",
    titel: "Dezelfde belofte",
    groen: "als op dag één.",
    beeld: "/images/FullSizeRender.JPEG",
    alt: "Villa met een verzorgd dak",
    onderschrift: "Een dak om trots op te zijn.",
    tekst: [
      "Onze ambitie is groot: MOS‑X uitbouwen tot dé referentie in dakonderhoud in Vlaanderen.",
      "Maar groeien doen we enkel als de service mee kan groeien. Elke klant moet hetzelfde gevoel hebben als bij onze allereerste klus: een dak dat er weer verzorgd uitziet, en de zekerheid dat alles klopt.",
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
  .ol-hero-grid { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr); gap: 64px; align-items: center; }
  .ol-hero .do-hero-tekst { max-width: 620px; }
  .ol-h1 { font-size: clamp(2.6rem, 5vw, 4.2rem) !important; line-height: 1.02 !important; }
  .ol-h1 span { color: #9BCB6C; }
  .ol-slogan { margin: -6px 0 18px; font: 800 clamp(1.25rem, 2vw, 1.6rem)/1.25 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.02em; color: #FFFFFF; }
  .ol-slogan span { color: #9BCB6C; }
  .ol-blobfoto { position: relative; justify-self: center; width: 100%; max-width: 500px; margin: 0 16px 10px 0; }
  .ol-blob { position: absolute; z-index: 0; inset: 22px -16px -10px 20px; background: #9BCB6C; border-radius: 60% 40% 42% 58% / 44% 56% 44% 56%; }
  .ol-blobfoto-in { position: relative; z-index: 1; aspect-ratio: 1 / 1.02; overflow: hidden; border-radius: 60% 40% 42% 58% / 44% 56% 44% 56%; box-shadow: 0 30px 60px -30px rgba(0,0,0,0.7); }
  .ol-blobfoto-in img { width: 100%; height: 100%; object-fit: cover; object-position: center 35%; display: block; }
  .ol-naam { position: absolute; z-index: 2; left: 8%; bottom: 9%; padding: 8px 14px; border-radius: 10px; background: rgba(11,15,12,0.82); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); box-shadow: 0 12px 28px -12px rgba(0,0,0,0.5); }
  .ol-naam b { display: block; font: 700 14px/1.2 var(--font-montserrat), system-ui, sans-serif; color: #FFFFFF; }
  .ol-naam small { display: block; margin-top: 2px; font: 500 11.5px/1.2 var(--font-inter), system-ui, sans-serif; color: #9BCB6C; white-space: nowrap; }

  .ol-figuur { position: relative; margin: 0; }
  .ol-figuur img, .ol-figuur video { display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; border-radius: 20px; background: #E8EDE2;
    box-shadow: 0 2px 16px rgba(0,0,0,0.07), 0 40px 80px -40px rgba(30,51,36,0.5); }
  .ol-hero .ol-figuur img { border: 1px solid rgba(155,203,108,0.35); box-shadow: 0 40px 80px -36px rgba(0,0,0,0.8); }
  .ol-figuur figcaption { position: absolute; left: 16px; bottom: 16px; right: 16px; width: fit-content; display: flex; align-items: center; gap: 9px; padding: 9px 14px; border-radius: 10px;
    background: rgba(11,15,12,0.82); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); box-shadow: 0 12px 28px -12px rgba(0,0,0,0.5);
    font: 700 13.5px/1.3 var(--font-montserrat), system-ui, sans-serif; color: #FFFFFF; }
  .ol-figuur figcaption::before { content: ""; flex: none; width: 8px; height: 8px; border-radius: 50%; background: #9BCB6C; box-shadow: 0 0 0 3px rgba(155,203,108,0.3); }

  .ol-bewijs-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 24px; }
  .ol-kaarten { display: grid; gap: 24px; }
  .ol-kaart { padding: 36px 36px 34px; border-radius: 20px; }
  .ol-kaart-g { background: radial-gradient(420px 240px at 100% 0%, rgba(255,255,255,0.22), transparent 70%), #9BCB6C; box-shadow: 0 30px 60px -36px rgba(122,181,78,0.9); }
  .ol-kaart-l { background: #FFFFFF; border: 1px solid #E5E7EB; box-shadow: 0 2px 16px rgba(0,0,0,0.07); }
  .ol-kaart-g .do-oog { color: rgba(11,15,12,0.65); }
  .ol-groot { margin: 0; font: 800 clamp(3.4rem, 6.5vw, 5.4rem)/0.95 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.045em; color: #0B0F0C; }
  .ol-middel { margin: 0; font: 800 clamp(1.9rem, 3.2vw, 2.6rem)/1.05 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.028em; color: #1A1A1A; }
  .ol-middel span { color: #9BCB6C; }
  .ol-sub { margin: 10px 0 14px; font: 800 22px/1.2 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.02em; color: #0B0F0C; }
  .ol-uitleg { margin: 0; max-width: 460px; font: 400 16px/1.65 var(--font-inter), system-ui, sans-serif; text-wrap: balance; }
  .ol-kaart-g .ol-uitleg { color: rgba(11,15,12,0.78); }
  .ol-kaart-l .ol-uitleg { margin-top: 14px; color: #545454; }
  .ol-bewijs-foto { position: relative; border-radius: 20px; overflow: hidden; min-height: 420px; box-shadow: 0 2px 16px rgba(0,0,0,0.07), 0 40px 80px -40px rgba(30,51,36,0.5); }
  .ol-bewijs-foto img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
  .ol-bewijs-foto span { position: absolute; left: 18px; bottom: 18px; padding: 9px 14px; border-radius: 999px; background: rgba(255,255,255,0.95); font: 600 13.5px var(--font-inter), system-ui, sans-serif; color: #1A1A1A; }

  .ol-hoofdstuk-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 80px; align-items: center; }
  .ol-omgekeerd .ol-figuur { order: -1; }
  .ol-hoofdstuk .do-h2 span { display: block; }
  .ol-hoofdstuk .do-h2 { margin-bottom: 22px; }
  .ol-tekst p:not(.do-oog) { margin: 0 0 16px; max-width: 560px; font: 400 17px/1.75 var(--font-inter), system-ui, sans-serif; color: #545454; text-wrap: balance; }
  .ol-tekst p:not(.do-oog):last-child { margin-bottom: 0; }
  .ol-tekst ul { margin: 0 0 18px; padding: 0; list-style: none; display: grid; gap: 10px; max-width: 560px; }
  .ol-tekst li { position: relative; padding-left: 32px; font: 400 16.5px/1.6 var(--font-inter), system-ui, sans-serif; color: #3A3A3A; text-wrap: balance; }
  .ol-tekst li::before { content: ""; position: absolute; left: 0; top: 3px; width: 20px; height: 20px; border-radius: 50%;
    background: #ECEDEA url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23545454' stroke-width='3' stroke-linecap='round'%3E%3Cpath d='M18 6 6 18M6 6l12 12'/%3E%3C/svg%3E") center / 11px no-repeat; }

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

  .ol-slot { display: flex; align-items: center; justify-content: space-between; gap: 40px; padding: 44px 48px; border-radius: 24px; color: #FFFFFF;
    background: radial-gradient(520px 320px at 0% 100%, rgba(155,203,108,0.16), transparent 70%), linear-gradient(160deg, #1E3324 0%, #0B0F0C 75%);
    border: 1px solid rgba(155,203,108,0.3); box-shadow: 0 2px 16px rgba(0,0,0,0.07), 0 40px 80px -36px rgba(11,15,12,0.65); }
  .ol-slot .do-h2 { color: #FFFFFF; margin-bottom: 12px; }
  .ol-slot p.ol-slot-p { margin: 0 0 18px; max-width: 560px; text-wrap: balance; font: 400 16.5px/1.65 var(--font-inter), system-ui, sans-serif; color: rgba(255,255,255,0.75); }
  .ol-slot ul { display: flex; flex-wrap: wrap; gap: 10px 22px; margin: 0; padding: 0; list-style: none; }
  .ol-slot li { display: inline-flex; align-items: center; gap: 10px; font: 500 15px var(--font-inter), system-ui, sans-serif; color: #FFFFFF; }
  .ol-slot li svg { flex: none; width: 22px; height: 22px; padding: 4px; border-radius: 50%; background: #9BCB6C; color: #FFFFFF; }
  .ol-slot-knoppen { display: flex; flex-direction: column; gap: 10px; flex: none; }

  @media (max-width: 1024px) {
    .ol-hero-grid, .ol-hoofdstuk-grid, .ol-bewijs-grid { grid-template-columns: minmax(0, 1fr); gap: 44px; }
    .ol-omgekeerd .ol-figuur { order: 0; }
    .ol-bewijs-foto { min-height: 340px; }
    .ol-real-rij { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .ol-slot { flex-direction: column; align-items: stretch; padding: 36px 28px; }
  }
  @media (max-width: 640px) {
    .ol-hero .do-oog { font-size: 10.5px; letter-spacing: .06em; }
    .ol-blobfoto { max-width: 340px; }
    .ol-figuur figcaption { left: 12px; bottom: 12px; font-size: 12.5px; padding: 8px 12px; }
    .ol-kaart { padding: 28px 24px 26px; }
    .ol-tekst p:not(.do-oog) { font-size: 16.5px; }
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
        <div className="do-wrap ol-hero-grid">
          <div className="do-hero-tekst">
            <BackLink href="/" dark />
            <p className="do-kruimel"><Link href="/">Home</Link><ChevronRight size={13} color="#9BCB6C" />Over ons</p>
            <p className="do-oog">Antwerpen · Limburg · Vlaams-Brabant</p>
            <h1 className="do-h1 ol-h1">Wij zijn <span>MOS&#8209;X.</span></h1>
            <p className="ol-slogan">Wij zorgen voor daken. <span>En voor gemoedsrust.</span></p>
            <p className="do-p">We reinigen, beschermen en onderhouden daken, met eerlijk advies en een vaste prijs vooraf. Elk dak dat we afleveren, moet een dak zijn waar we trots op zijn. Daarvoor is MOS&#8209;X opgericht.</p>
            <div className="do-hero-knoppen">
              <button type="button" className="do-knop do-knop-g mx-glow" onClick={() => setBezoekOpen(true)}>Plan een gratis plaatsbezoek<ChevronRight size={17} /></button>
              <a className="do-knop do-knop-d" href="https://wa.me/32468352869" target="_blank" rel="noopener noreferrer"><MessageCircle size={17} />Vraag het via WhatsApp</a>
            </div>
            <HeroVertrouwen />
          </div>
          <div className="ol-blobfoto">
            <span className="ol-blob" aria-hidden="true" />
            <div className="ol-blobfoto-in">
              <img src="/images/yannick-op-dak-srgb.JPEG" alt="Yannick Gysen, oprichter van MOS-X, op een dak" />
            </div>
            <div className="ol-naam"><b>Yannick Gysen</b><small>Oprichter &amp; zaakvoerder</small></div>
          </div>
        </div>
      </section>

      {/* Bewijs */}
      <section className="do-sectie do-wit" aria-label="MOS-X in het kort">
        <div className="do-wrap ol-bewijs-grid">
          <div className="ol-kaarten">
            <div className="ol-kaart ol-kaart-g">
              <p className="do-oog">Klanten</p>
              <p className="ol-groot">5,0</p>
              <p className="ol-sub">op Google, alle reviews 5 sterren</p>
              <p className="ol-uitleg">Gebaseerd op de reviews van echte klanten. Hun ervaring zegt meer dan elke slogan.</p>
            </div>
            <div className="ol-kaart ol-kaart-l">
              <p className="do-oog">Bekend van tv</p>
              <p className="ol-middel">vtm <span>Lifestyle &amp; Wonen</span></p>
              <p className="ol-uitleg">MOS&#8209;X kwam in beeld op vtm Lifestyle &amp; Wonen. Een mooie erkenning voor ons vak, en voor wat we elke dag op de daken doen.</p>
            </div>
          </div>
          <div className="ol-bewijs-foto">
            <img src="/images/16.JPEG" alt="Een woning met een behandeld dak en de bestelwagen van MOS-X" loading="lazy" />
          </div>
        </div>
      </section>

      {/* Het verhaal in hoofdstukken */}
      {hoofdstukken.map((h, i) => (
        <section key={h.oog} className={`do-sectie ol-hoofdstuk ${i % 2 === 0 ? "do-zacht" : "do-wit ol-omgekeerd"}`}>
          <div className="do-wrap ol-hoofdstuk-grid">
            <div className="ol-tekst">
              <p className="do-oog">{h.oog}</p>
              <h2 className="do-h2">{h.titel} <span>{h.groen}</span></h2>
              {h.tekst.map((t) => <p key={t}>{t}</p>)}
              {h.lijst && <ul>{h.lijst.map((l) => <li key={l}>{l}</li>)}</ul>}
              {h.naLijst?.map((t) => <p key={t}>{t}</p>)}
            </div>
            <figure className="ol-figuur">
              {h.video
                ? <video src={h.video} poster={h.poster} autoPlay muted loop playsInline preload="metadata" aria-label={h.alt} />
                : <img src={h.beeld} alt={h.alt} loading="lazy" />}
              <figcaption>{h.onderschrift}</figcaption>
            </figure>
          </div>
        </section>
      ))}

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
