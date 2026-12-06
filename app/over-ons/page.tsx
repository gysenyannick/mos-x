"use client";

import { useState } from "react";
import Link from "next/link";
import { CalendarCheck, Check, ChevronDown, ChevronRight, Loader2, MapPin, MessageCircle, MessageSquareText, X } from "lucide-react";
import BackLink from "@/components/back-link";
import PageLayout from "@/components/page-layout";
import HeroVertrouwen from "@/components/hero-vertrouwen";
import SiteReviews from "@/components/site-reviews";
import { PlaatsbezoekModal } from "@/components/plaatsbezoek-modal";
import { DIENST_CSS } from "@/components/dienst-stijl";
import { COATING_CSS } from "@/components/coating-stijl";
import BeforeAfterSlider from "@/components/before-after-slider";
import { gemeentesIn, PROV_NAAM, type ProvSlug } from "@/lib/gemeentes";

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
    beeld: "/images/Weer een dak ontmost.jpg",
    alt: "Woning met een gereinigd dak, de bestelwagen van MOS-X en het bord 'Weer een dak ontmost'",
    tekst: [
      "Zo ontstond MOS‑X: een specialist in dakonderhoud. Daken reinigen, beschermen en onderhouden. Dat is ons vak, en daar gaan we volledig voor.",
      "Met al onze ervaring werkten we voor elk type dak een eigen behandelingsmethode uit: de MOS‑SELECT en MOS‑MAX behandeling. Met ons uniek onderhoudsplan houden we je dak daarna ook mosvrij, jaar na jaar.",
      "Wat ons drijft, is eenvoudig. Eerlijk advies, ook als je minder nodig hebt dan je dacht. Een prijs die vooraf vastligt. En afspraken die we nakomen, tot de laatste pan.",
    ],
  },
  {
    oog: "Groeien",
    titel: "Kwaliteit bewaken",
    groen: "terwijl we groeien.",
    beeld: "/images/IMG_4543.JPEG",
    alt: "Vakman van MOS-X reinigt een dak, veilig gezekerd met ladder en lijn",
    tekst: [
      "Groeien zonder dat de kwaliteit verwatert, is de echte uitdaging. Daarom werkt elk dak bij MOS‑X volgens dezelfde vaste werkwijze, afgestemd op het materiaal en de staat van dat dak.",
      "Wordt het druk, dan werken we enkel met vakmensen die we vertrouwen. We zijn VCA-gecertificeerd, de zaakvoerder staat zelf mee op het dak, en jij houdt één vast aanspreekpunt.",
    ],
  },
  {
    oog: "Technologie",
    titel: "Slim werken,",
    groen: "sneller geholpen.",
    beeld: "/images/drone-dakreiniging-oranje.webp",
    alt: "Dronebeeld van een dak met oranje pannen tijdens een dakreiniging: half gereinigd, half nog vol mos",
    tekst: [
      "We investeren volop in technologie en AI. Niet om het persoonlijke contact te vervangen, maar om je sneller te helpen.",
      "Je berekent online in 60 seconden een richtprijs, ziet je dak in een nieuwe kleur op een foto van je eigen woning en krijgt via WhatsApp snel antwoord. Geen offertes die blijven liggen.",
    ],
  },
  {
    oog: "Onze belofte",
    titel: "Dezelfde belofte",
    groen: "als op dag één.",
    beeld: "/images/villa-gecoat-zwembad.webp",
    alt: "Moderne villa met een verzorgd donker dak, tuin en zwembad",
    tekst: [
      "Onze ambitie is groot: MOS‑X uitbouwen tot dé referentie in dakonderhoud in Vlaanderen.",
      "Maar groeien doen we enkel als de service mee kan groeien. Elke klant moet hetzelfde gevoel hebben als bij onze allereerste klus: een verzorgd dak, en de zekerheid dat alles klopt.",
    ],
  },
];

const realisaties = [
  { voor: "/images/olen-voor.png", na: "/images/olen-na.png" },
  { voor: "/images/koningshooikt-voor.jpg", na: "/images/koningshooikt-na.jpg" },
  { voor: "/images/Before bevel.jpg", na: "/images/Na bevel.jpg" },
];

const PROVINCIES: ProvSlug[] = ["antwerpen", "limburg", "vlaams-brabant"];

const CSS = `
  /* Hero */
  .ol-hero { padding-bottom: 120px; }
  .ol-hero::after { display: none !important; }
  .ol-hero-bg { position: absolute; inset: 0; z-index: -1; pointer-events: none;
    background: linear-gradient(90deg, #0B0F0C 0%, rgba(11,15,12,0.94) 45%, rgba(11,15,12,0.55) 100%), url("/images/dak-antraciet-bestelwagen.webp") right center / cover no-repeat; }
  .ol-hero-bg::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 1px; background: linear-gradient(90deg, transparent, rgba(155,203,108,0.6), transparent); }
  .ol-hero-grid { display: block; }
  @media (max-width: 1024px) { .ol-hero-bg { background: linear-gradient(180deg, rgba(11,15,12,0.9) 0%, rgba(11,15,12,0.96) 60%, #0B0F0C 100%), url("/images/dak-antraciet-bestelwagen.webp") center / cover no-repeat; } }
  .ol-hero .do-hero-tekst { max-width: 680px; }
  .ol-h1 { font-size: clamp(2.4rem, 4.4vw, 3.7rem) !important; line-height: 1.04 !important; }
  .ol-h1 span { display: block; color: #9BCB6C; }
  .ol-hero .do-p { max-width: 540px; text-wrap: balance; }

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
  .ol-stap-beeld img[src*="villa-gecoat"] { object-position: center 80%; }
  .ol-stap-beeld img, .ol-stap-beeld video { display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; border-radius: 20px; background: #E8EDE2; box-shadow: 0 2px 16px rgba(0,0,0,0.07), 0 36px 70px -40px rgba(30,51,36,0.55); }
  .ol-dit { position: absolute; z-index: 2; left: -18px; top: -30px; display: grid; grid-template-columns: auto; padding: 10px 16px 10px 14px; border-radius: 12px; background: #0B0F0C; box-shadow: 0 16px 30px -14px rgba(11,15,12,0.6); transform: rotate(-3deg); }
  .ol-dit b { font: 800 17px/1.15 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.02em; color: #FFFFFF; }
  .ol-dit small { font: 500 12px/1.3 var(--font-inter), system-ui, sans-serif; color: #9BCB6C; }
  .ol-dit svg { position: absolute; left: calc(100% - 30px); top: 22px; width: 92px; height: 54px; transform: rotate(8deg); }
  .ol-problemen { margin: 6px 0 18px; padding: 0; list-style: none; display: grid; grid-template-columns: minmax(0, 1fr); gap: 8px; max-width: 440px; }
  .ol-problemen li { display: flex; align-items: center; gap: 10px; padding: 11px 14px; border-radius: 12px; background: #FFFFFF; border: 1px solid #E5E7EB; font: 600 14px/1.35 var(--font-inter), system-ui, sans-serif; color: #1A1A1A; }
  .ol-problemen svg { flex: none; width: 20px; height: 20px; padding: 4px; border-radius: 50%; background: #F1F2EF; color: #8E8E89; }
  .ol-slotzin { font-weight: 600 !important; color: #1A1A1A !important; }

  /* Werkgebied */
  .ol-gebied { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 64px; align-items: start; }
  .ol-gebied-p { margin: 14px 0 26px; font: 400 16.5px/1.65 var(--font-inter), system-ui, sans-serif; color: #545454; text-wrap: balance; }
  .ol-prov { display: grid; gap: 10px; }
  .ol-prov-item { border-radius: 14px; background: #FFFFFF; border: 1px solid #E5E7EB; overflow: hidden; transition: border-color .2s ease, box-shadow .2s ease; }
  .ol-prov-item.open { border-color: #9BCB6C; box-shadow: 0 2px 16px rgba(0,0,0,0.07); }
  .ol-prov-item > button { width: 100%; display: flex; align-items: center; gap: 12px; padding: 16px 18px; border: 0; background: transparent; cursor: pointer; text-align: left;
    font: 800 17px var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.015em; color: #1A1A1A; transition: background-color .2s ease, color .2s ease; }
  .ol-prov-item > button svg:first-child { color: #9BCB6C; flex: none; }
  .ol-prov-item > button small { margin-left: auto; font: 500 13px var(--font-inter), system-ui, sans-serif; color: #8E8E89; }
  .ol-prov-item > button:hover { color: #7AB54E; }
  .ol-prov-item > button:active { background: #F7F8F6; }
  .ol-prov-item > button:focus-visible { outline: 2px solid #9BCB6C; outline-offset: -2px; border-radius: 14px; }
  .ol-prov-item.open > button { background: #F2F8EC; }
  .ol-prov-pijl { flex: none; color: #8E8E89; transition: transform .2s ease; }
  .ol-prov-item.open .ol-prov-pijl { transform: rotate(180deg); color: #7AB54E; }
  .ol-prov-inhoud { padding: 14px 18px 18px; border-top: 1px solid #E5E7EB; max-height: 300px; overflow-y: auto; }
  .ol-prov-inhoud .ol-prov-link { display: inline-block; margin-bottom: 12px; font: 700 14px var(--font-montserrat), system-ui, sans-serif; color: #7AB54E; text-decoration: none; }
  .ol-prov-inhoud .ol-prov-link:hover { color: #1A1A1A; text-decoration: none; }
  .ol-prov-inhoud ul { margin: 0; padding: 0; list-style: none; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px 14px; }
  .ol-prov-inhoud a { font: 400 14.5px/1.5 var(--font-inter), system-ui, sans-serif; color: #3A3A3A; text-decoration: none; transition: color .2s ease; }
  .ol-prov-inhoud a:hover { color: #7AB54E; text-decoration: underline; text-underline-offset: 3px; }
  .ol-prov-inhoud a:focus-visible, .ol-prov-link:focus-visible { outline: 2px solid #9BCB6C; outline-offset: 2px; border-radius: 3px; }
  .ol-gebied-foto { position: sticky; top: 110px; border-radius: 20px; overflow: hidden; aspect-ratio: 4 / 4.4; box-shadow: 0 2px 16px rgba(0,0,0,0.07), 0 40px 80px -40px rgba(30,51,36,0.5); }
  .ol-gebied-foto img { width: 100%; height: 100%; object-fit: cover; display: block; }
  @media (max-width: 1024px) { .ol-gebied { grid-template-columns: minmax(0, 1fr); gap: 36px; } .ol-gebied-foto { position: static; aspect-ratio: 4 / 3; } }
  @media (max-width: 520px) { .ol-prov-inhoud ul { grid-template-columns: repeat(2, minmax(0, 1fr)); } }

  /* Feedback */
  .ol-fb { padding: 64px 24px; background: #FFFFFF; border-top: 1px solid #E5E7EB; }
  .ol-fb-grid { display: flex; align-items: center; justify-content: space-between; gap: 32px 48px; }
  .ol-fb-titel { margin: 0 0 8px; font: 800 clamp(1.6rem, 2.6vw, 2.1rem)/1.12 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.028em; color: #1A1A1A; }
  .ol-fb-titel span { color: #9BCB6C; }
  .ol-fb-p { margin: 0; white-space: nowrap; font: 400 16px/1.6 var(--font-inter), system-ui, sans-serif; color: #545454; text-wrap: balance; }
  .ol-fb-knoppen { display: grid; gap: 10px; flex: none; width: min(380px, 100%); }
  .ol-fb-knoppen .do-knop { justify-content: center; width: 100%; }
  .ol-fb-knoppen .do-knop svg:last-child { margin-left: auto; }
  .ol-fb-knoppen .do-knop svg:first-child { flex: none; }
  @media (max-width: 640px) { .ol-fb { padding: 56px 16px; } }
  @media (max-width: 860px) { .ol-fb-grid { flex-direction: column; align-items: stretch; } .ol-fb-knoppen { width: 100%; } }

  @media (max-width: 1080px) { .ol-fb-p { white-space: normal; max-width: 460px; } }
  .ol-fbm { position: fixed; inset: 0; z-index: 200; display: grid; place-items: center; padding: 16px; background: rgba(11,15,12,0.6); backdrop-filter: blur(4px); -webkit-backdrop-filter: blur(4px); }
  .ol-fbm-kaart { position: relative; width: min(480px, 100%); padding: 32px 30px 28px; border-radius: 20px; background: #FFFFFF; border-top: 4px solid #9BCB6C; box-shadow: 0 40px 80px -30px rgba(0,0,0,0.6); }
  .ol-fbm-sluit { position: absolute; top: 14px; right: 14px; width: 38px; height: 38px; border-radius: 50%; border: 0; display: grid; place-items: center; background: #F7F8F6; color: #545454; cursor: pointer; transition: background-color .2s ease, color .2s ease; }
  .ol-fbm-sluit:hover { background: #EEF6E6; color: #1A1A1A; }
  .ol-fbm-sluit:focus-visible { outline: 2px solid #9BCB6C; outline-offset: 2px; }
  .ol-fbm-titel { margin: 0 0 20px; font: 800 26px/1.15 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.028em; color: #1A1A1A; }
  .ol-fbm-titel span { color: #9BCB6C; }
  .ol-fbm-label { display: block; margin: 0 0 6px; font: 700 14px var(--font-montserrat), system-ui, sans-serif; color: #1A1A1A; }
  .ol-fbm-label small { font: 400 12.5px var(--font-inter), system-ui, sans-serif; color: #8E8E89; }
  .ol-fbm textarea, .ol-fbm input:not(.ol-fbm-pot) { width: 100%; box-sizing: border-box; margin-bottom: 16px; padding: 12px 14px; border-radius: 10px; border: 1px solid #E5E7EB; background: #FFFFFF;
    font: 400 16px/1.5 var(--font-inter), system-ui, sans-serif; color: #1A1A1A; transition: border-color .2s ease, box-shadow .2s ease; resize: vertical; }
  .ol-fbm textarea:focus, .ol-fbm input:focus { outline: none; border-color: #9BCB6C; box-shadow: 0 0 0 4px rgba(155,203,108,0.18); }
  .ol-fbm-pot { position: absolute; left: -9999px; width: 1px; height: 1px; opacity: 0; }
  .ol-fbm form .do-knop { width: 100%; justify-content: center; }
  .ol-fbm-ok { display: flex; align-items: center; gap: 10px; margin: 0; padding: 16px; border-radius: 12px; background: #F2F8EC; font: 600 15.5px var(--font-inter), system-ui, sans-serif; color: #1A1A1A; }
  .ol-fbm-ok svg { color: #7AB54E; }
  .ol-fbm-fout { margin: 12px 0 0; font: 400 14px var(--font-inter), system-ui, sans-serif; color: #B42318; }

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
    .ol-slot { padding: 30px 20px; }
    .ol-slot-knoppen .do-knop { width: 100%; justify-content: center; }
    /* Tijdlijn: marge tot de rand, titels netjes op 2 regels */
    .ol-verhaal { padding-left: 16px; padding-right: 16px; }
    .ol-stap .do-h2 { font-size: min(29.64px, calc((100vw - 88px) / 11.9)) !important; }
    .ol-stap .do-h2 span { white-space: nowrap; }
    /* vtm Lifestyle & Wonen op 1 regel */
    .ol-middel { white-space: nowrap; font-size: min(28.8px, calc((100vw - 82px) / 11.6)); }
    /* Afsluiter: voordelen onder elkaar */
    .ol-slot ul { flex-direction: column; gap: 10px; }
  }
  @media (min-width: 641px) and (max-width: 1024px) { .ol-verhaal { padding-left: 24px; padding-right: 24px; } }
`;

export default function OverOnsPage() {
  const [bezoekOpen, setBezoekOpen] = useState(false);
  const [fbOpen, setFbOpen] = useState(false);
  const [fbStatus, setFbStatus] = useState<"" | "bezig" | "ok" | "fout">("");
  const stuurFeedback = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFbStatus("bezig");
    const fd = new FormData(e.currentTarget);
    fd.set("pagina", window.location.pathname);
    try { const r = await fetch("/api/feedback", { method: "POST", body: fd }); setFbStatus(r.ok ? "ok" : "fout"); } catch { setFbStatus("fout"); }
  };
  const [openProv, setOpenProv] = useState<ProvSlug | null>(null);

  return (
    <PageLayout>
      <style>{DIENST_CSS + COATING_CSS + CSS}</style>

      {/* Hero */}
      <section className="do-hero ol-hero">
        <span className="ol-hero-bg" aria-hidden="true" />
        <div className="do-wrap ol-hero-grid">
          <div className="do-hero-tekst">
            <BackLink href="/" dark />
            <p className="do-kruimel"><Link href="/">Home</Link><ChevronRight size={13} color="#9BCB6C" />Over ons</p>
            <p className="do-oog">Over MOS&#8209;X</p>
            <h1 className="do-h1 ol-h1">Wij houden je <span>dak in topconditie.</span></h1>
            <p className="do-p">MOS&#8209;X reinigt, beschermt en onderhoudt daken in Antwerpen, Limburg en Vlaams&#8209;Brabant. Zodat je dak jaren langer meegaat, en jij er geen omkijken meer naar hebt.</p>
            <div className="do-hero-knoppen">
              <button type="button" className="do-knop do-knop-g mx-glow" onClick={() => setBezoekOpen(true)}>Plan een gratis plaatsbezoek<ChevronRight size={17} /></button>
              <Link className="do-knop do-knop-d" href="/realisaties">Bekijk onze realisaties<ChevronRight size={17} /></Link>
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
      <section className="do-sectie do-wit">
        <div className="do-wrap">
          <div className="do-kop">
            <div>
              <p className="do-oog">Voor en na</p>
              <h2 className="do-h2">Onze <span>realisaties.</span></h2>
            </div>
            <Link className="do-knop do-knop-licht" href="/realisaties">Bekijk alle realisaties<ChevronRight size={17} /></Link>
          </div>
          <div className="do-resultaten">
            {realisaties.map((x) => (
              <div key={x.voor} className="dc-res">
                <BeforeAfterSlider beforeSrc={x.voor} afterSrc={x.na} borderRadius="0" aspectRatio="4/3" />
              </div>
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
              <h2 className="do-h2">Klaar voor een <span>verzorgd dak?</span></h2>
              <p className="ol-slot-p">Plan een gratis plaatsbezoek. Je krijgt meteen een vaste prijs.</p>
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

      {/* Werkgebied */}
      <section className="do-sectie do-zacht">
        <div className="do-wrap ol-gebied">
          <div>
            <p className="do-oog">Werkgebied</p>
            <h2 className="do-h2">Hier vind je <span>MOS&#8209;X.</span></h2>
            <p className="ol-gebied-p">We werken in drie provincies. Kies je provincie en vind je gemeente.</p>
            <div className="ol-prov">
              {PROVINCIES.map((p) => {
                const open = openProv === p;
                const lijst = gemeentesIn(p).slice().sort((a, b) => a.naam.localeCompare(b.naam, "nl"));
                return (
                  <div key={p} className={open ? "ol-prov-item open" : "ol-prov-item"}>
                    <button type="button" aria-expanded={open} onClick={() => setOpenProv(open ? null : p)}>
                      <MapPin size={18} aria-hidden="true" />{PROV_NAAM[p]}<small>{lijst.length} gemeenten</small>
                      <ChevronDown size={20} className="ol-prov-pijl" aria-hidden="true" />
                    </button>
                    {open && (
                      <div className="ol-prov-inhoud" role="region" aria-label={`Gemeenten in ${PROV_NAAM[p]}`}>
                        <Link className="ol-prov-link" href={`/regio/${p}`}>Alles over provincie {PROV_NAAM[p]} ›</Link>
                        <ul>
                          {lijst.map((g) => <li key={g.slug}><Link href={`/regio/${p}/${g.slug}`}>{g.naam}</Link></li>)}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
          <div className="ol-gebied-foto">
            <img src="/images/IMG_4581 achteraanzicht coating.JPEG" alt="Achterzijde van een woning met een gecoat dak" loading="lazy" />
          </div>
        </div>
      </section>

      {/* Feedback */}
      <section className="ol-fb" aria-labelledby="fb-titel">
        <div className="do-wrap ol-fb-grid">
          <div>
            <h2 id="fb-titel" className="ol-fb-titel">Vond je wat <span>je zocht?</span></h2>
            <p className="ol-fb-p">Zo niet, laat het ons weten. Zo maken we de website elke dag beter.</p>
          </div>
          <div className="ol-fb-knoppen">
            <a className="do-knop do-knop-g" href="https://wa.me/32468352869" target="_blank" rel="noopener noreferrer"><MessageCircle size={17} />Stel je vraag via WhatsApp<ChevronRight size={17} /></a>
            <button type="button" className="do-knop do-knop-licht" onClick={() => { setFbStatus(""); setFbOpen(true); }}><MessageSquareText size={17} />Geef feedback op de website<ChevronRight size={17} /></button>
          </div>
        </div>
      </section>

      {fbOpen && (
        <div className="ol-fbm" role="dialog" aria-modal="true" aria-labelledby="fbm-titel" onClick={(e) => { if (e.target === e.currentTarget) setFbOpen(false); }} onKeyDown={(e) => { if (e.key === "Escape") setFbOpen(false); }}>
          <div className="ol-fbm-kaart">
            <button type="button" className="ol-fbm-sluit" onClick={() => setFbOpen(false)} aria-label="Sluiten"><X size={20} /></button>
            <p className="do-oog">Feedback</p>
            <h2 id="fbm-titel" className="ol-fbm-titel">Wat kunnen we <span>beter doen?</span></h2>
            {fbStatus === "ok" ? (
              <p className="ol-fbm-ok" role="status"><Check size={18} strokeWidth={3} aria-hidden="true" />Bedankt! We lezen elke reactie.</p>
            ) : (
              <form onSubmit={stuurFeedback}>
                <label className="ol-fbm-label" htmlFor="fb-bericht">Je feedback</label>
                <textarea id="fb-bericht" name="bericht" required minLength={3} rows={4} placeholder="Wat zocht je, of wat kan beter?" autoFocus />
                <label className="ol-fbm-label" htmlFor="fb-email">E-mail <small>(niet verplicht, als je een antwoord wil)</small></label>
                <input id="fb-email" name="email" type="email" autoComplete="email" placeholder="naam@voorbeeld.be" />
                <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="ol-fbm-pot" />
                <button type="submit" className="do-knop do-knop-g" disabled={fbStatus === "bezig"}>
                  {fbStatus === "bezig" ? <Loader2 size={17} className="zk-spin" /> : <MessageSquareText size={17} />}Verstuur feedback
                </button>
                {fbStatus === "fout" && <p className="ol-fbm-fout" role="alert">Er ging iets mis. Stuur je feedback gerust naar info@mos-x.be.</p>}
              </form>
            )}
          </div>
        </div>
      )}

      <PlaatsbezoekModal open={bezoekOpen} onClose={() => setBezoekOpen(false)} bron="Over ons pagina" />
    </PageLayout>
  );
}
