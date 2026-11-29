"use client";

import { useState } from "react";
import Link from "next/link";
import { CalendarCheck, Check, ChevronRight, MessageCircle } from "lucide-react";
import PageLayout from "@/components/page-layout";
import SiteReviews from "@/components/site-reviews";
import { PlaatsbezoekModal } from "@/components/plaatsbezoek-modal";

const hoofdstukken = [
  {
    titel: "Het begin",
    beeld: "/images/IMG_5898.JPEG",
    alt: "Yannick reinigt een dak met oranje dakpannen",
    onderschrift: "Werk waar je trots op kunt zijn. Daar begon het.",
    tekst: [
      "Yannick wilde altijd al ondernemer worden. Als kind had hij grote plannen, en als jonge gast was hij voortdurend met iets eigens bezig.",
      "Met zijn technische achtergrond zag hij iets wat veel anderen niet zagen: overal stonden daken die verwaarloosd werden. Daken die met wat onderhoud nog jaren mee konden, maar die stilaan kapotgingen door mos en vocht.",
      "Via iemand uit het vak kwam hij in contact met dakonderhoud. Hij zag meteen de kans. Dit werd zijn vak.",
    ],
  },
  {
    titel: "Wat klanten echt nodig hadden",
    beeld: "/images/yannick-werk.png",
    alt: "Een dak wordt gereinigd",
    onderschrift: "Een plaatsbezoek is een gesprek, geen verkooppraatje.",
    tekst: [
      "Wie rondkeek in de sector, zag telkens dezelfde problemen. Daken die te hard werden afgespoten. Reinigingen zonder behandeling, waardoor het mos na korte tijd terug was. Prijzen die achteraf hoger uitvielen dan afgesproken.",
      "Klanten wilden iets eenvoudigs: iemand die eerlijk zegt wat hun dak nodig heeft, vooraf een vaste prijs geeft en doet wat hij belooft.",
      "Vakmanschap alleen was dus niet genoeg. Het ging net zo goed om duidelijkheid, afspraken en respect voor iemands woning.",
    ],
  },
  {
    titel: "MOS-X is geboren",
    video: "/videos/Dakreiniging_yannick.mp4",
    poster: "/images/dakreiniging-dienst-poster.jpg",
    alt: "Video van een dakreiniging door MOS-X",
    onderschrift: "Eén vak, tot in de puntjes.",
    tekst: [
      "Zo ontstond MOS\u2011X. Geen dakwerker die van alles een beetje doet, maar een specialist in één ding: daken reinigen, beschermen en onderhouden.",
      "Voor elk type dak werkten we een eigen behandeling uit: een dakreiniging met antimosbehandeling, MOS\u2011PLUS voor nieuwere daken, MOS\u2011MAX voor daken die een nieuwe beschermlaag nodig hebben, en MOS\u2011CARE om je dak daarna verzorgd te houden.",
      "Drie waarden staan centraal: eerlijk, vakkundig en persoonlijk. Niet als slogan, maar in elke stap: van het eerste advies tot het opruimen na de werken.",
    ],
  },
  {
    titel: "Kwaliteit bewaken terwijl we groeien",
    beeld: "/images/yannick-hero-poster.jpg",
    alt: "De bestelwagen van MOS-X bij een werf",
    onderschrift: "Elke werf volgens dezelfde werkwijze.",
    tekst: [
      "Groeien is makkelijk. Groeien zonder dat de kwaliteit verwatert, is de echte uitdaging. Daarom werkt elk dak bij MOS\u2011X volgens dezelfde vaste werkwijze, afgestemd op het materiaal en de staat van dat dak.",
      "Wordt het druk, dan werken we enkel met vakmensen die we vertrouwen en die dezelfde aanpak volgen. We zijn VCA-gecertificeerd, en de zaakvoerder staat nog altijd zelf mee op het dak.",
      "Voor jou verandert er niets: je hebt één vast aanspreekpunt, van de eerste vraag tot na de werken.",
    ],
  },
  {
    titel: "Slim werken met technologie",
    beeld: "/images/dak-antraciet-bestelwagen.webp",
    alt: "Een gecoat dak van bovenaf gezien",
    onderschrift: "Sneller duidelijkheid, minder wachten.",
    tekst: [
      "We investeren volop in technologie en AI. Niet om het persoonlijke contact te vervangen, maar om je sneller en beter te helpen.",
      "Op onze website bereken je in 60 seconden een richtprijs, en zie je op een foto van je eigen woning hoe je dak eruitziet in een nieuwe kleur. Na de werken vind je in je eigen klantenzone de planning, de foto's, je documenten en je garantie terug.",
      "Minder wachten op een offerte, meer duidelijkheid. Zo hoort dakonderhoud vandaag te werken.",
    ],
  },
  {
    titel: "Dezelfde belofte als op dag één",
    beeld: "/images/IMG_4584 Vooraanzicht dakcoating.JPEG",
    alt: "Woning met een vernieuwd, gecoat dak",
    onderschrift: "Een dak om trots op te zijn.",
    tekst: [
      "Onze ambitie is groot: MOS\u2011X uitbouwen tot dé referentie in dakonderhoud in Vlaanderen.",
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
  .ol-wrap { max-width: 1200px; margin: 0 auto; padding: 0 24px; }
  .ol-oog { margin: 0 0 14px; font: 700 12.5px var(--font-montserrat), system-ui, sans-serif; letter-spacing: .14em; text-transform: uppercase; color: #7AB54E; }
  .ol-knoppen { display: flex; flex-wrap: wrap; gap: 12px; }
  .ol-knop { display: inline-flex; align-items: center; justify-content: center; gap: 10px; height: 54px; padding: 0 22px; border-radius: 12px; border: 0; cursor: pointer; text-decoration: none; white-space: nowrap;
    font: 700 15.5px var(--font-montserrat), system-ui, sans-serif; transition: background-color .2s ease, box-shadow .2s ease, transform .15s ease, border-color .2s ease, color .2s ease; }
  .ol-knop-g { background: #9BCB6C; color: #FFFFFF; box-shadow: 0 12px 26px -12px rgba(122,181,78,0.9); }
  .ol-knop-g:hover { background: #7AB54E; box-shadow: 0 14px 30px -12px rgba(122,181,78,1); }
  .ol-knop-d { background: #1A1A1A; color: #FFFFFF; box-shadow: 0 12px 26px -14px rgba(26,26,26,0.7); }
  .ol-knop-d:hover { background: #2A2A2A; }
  .ol-knop-l { background: transparent; color: #1A1A1A; border: 1.5px solid #1A1A1A; }
  .ol-knop-l:hover { background: #1A1A1A; color: #FFFFFF; }
  .ol-knop:active { transform: translateY(1px); }
  .ol-knop:focus-visible { outline: 2px solid #9BCB6C; outline-offset: 3px; }

  .ol-hero { position: relative; padding: 150px 0 72px; background: radial-gradient(760px 420px at 85% 0%, rgba(155,203,108,0.16), transparent 70%), radial-gradient(560px 360px at 0% 100%, rgba(155,203,108,0.07), transparent 70%), #F7F8F6; }
  .ol-hero-grid { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr); gap: 64px; align-items: center; }
  .ol-regio { margin: 0 0 18px; font: 700 13px var(--font-montserrat), system-ui, sans-serif; letter-spacing: .12em; text-transform: uppercase; color: #545454; }
  .ol-hero h1 { margin: 0 0 22px; font: 800 clamp(2.6rem, 5vw, 4.2rem)/1.02 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.035em; color: #1A1A1A; }
  .ol-hero h1 span { color: #9BCB6C; }
  .ol-hero-p { margin: 0 0 32px; max-width: 540px; font: 400 18px/1.7 var(--font-inter), system-ui, sans-serif; color: #545454; text-wrap: pretty; }
  .ol-figuur { margin: 0; }
  .ol-figuur img, .ol-figuur video { display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; border-radius: 24px; background: #E8EDE2;
    box-shadow: 0 2px 16px rgba(0,0,0,0.07), 0 40px 80px -40px rgba(30,51,36,0.5); }
  .ol-figuur figcaption { display: flex; align-items: center; gap: 10px; margin-top: 14px; font: italic 400 14.5px var(--font-inter), system-ui, sans-serif; color: #545454; }
  .ol-figuur figcaption::before { content: ""; flex: none; width: 8px; height: 8px; border-radius: 50%; background: #9BCB6C; }

  .ol-bewijs { padding: 72px 0 96px; background: #FFFFFF; }
  .ol-bewijs-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 24px; }
  .ol-kaarten { display: grid; gap: 24px; }
  .ol-kaart { padding: 36px 36px 34px; border-radius: 24px; }
  .ol-kaart-g { background: radial-gradient(420px 240px at 100% 0%, rgba(255,255,255,0.22), transparent 70%), #9BCB6C; color: #0B0F0C; box-shadow: 0 30px 60px -36px rgba(122,181,78,0.9); }
  .ol-kaart-l { background: #F7F8F6; border: 1px solid #E5E7EB; }
  .ol-kaart .ol-oog { color: rgba(11,15,12,0.7); }
  .ol-kaart-l .ol-oog { color: #545454; }
  .ol-groot { margin: 0; font: 800 clamp(3.4rem, 6.5vw, 5.4rem)/0.95 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.045em; }
  .ol-middel { margin: 0; font: 800 clamp(1.9rem, 3.2vw, 2.6rem)/1.05 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.035em; color: #1A1A1A; }
  .ol-sub { margin: 10px 0 14px; font: 800 22px/1.2 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.02em; }
  .ol-uitleg { margin: 0; max-width: 520px; font: 400 16px/1.65 var(--font-inter), system-ui, sans-serif; }
  .ol-kaart-g .ol-uitleg { color: rgba(11,15,12,0.78); }
  .ol-kaart-l .ol-uitleg { margin-top: 14px; color: #545454; }
  .ol-kaart p { text-wrap: balance; }
  .ol-bewijs-foto { position: relative; border-radius: 24px; overflow: hidden; min-height: 420px; box-shadow: 0 2px 16px rgba(0,0,0,0.07), 0 40px 80px -40px rgba(30,51,36,0.5); }
  .ol-bewijs-foto img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
  .ol-bewijs-foto span { position: absolute; left: 18px; bottom: 18px; right: 18px; width: fit-content; padding: 9px 14px; border-radius: 999px; background: rgba(255,255,255,0.95); font: 600 13.5px var(--font-inter), system-ui, sans-serif; color: #1A1A1A; }

  .ol-hoofdstuk { padding: 96px 0; }
  .ol-hoofdstuk.zacht { background: radial-gradient(600px 360px at 100% 0%, rgba(155,203,108,0.06), transparent 70%), #F7F8F6; }
  .ol-hoofdstuk.wit { background: #FFFFFF; }
  .ol-hoofdstuk-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 80px; align-items: center; }
  .ol-hoofdstuk.omgekeerd .ol-figuur { order: -1; }
  .ol-hoofdstuk h2 { margin: 0 0 22px; font: 800 clamp(1.9rem, 3.2vw, 2.6rem)/1.1 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.03em; color: #1A1A1A; text-wrap: balance; }
  .ol-hoofdstuk p { margin: 0 0 18px; max-width: 580px; font: 400 17px/1.75 var(--font-inter), system-ui, sans-serif; color: #545454; text-wrap: pretty; }
  .ol-hoofdstuk p:last-child { margin-bottom: 0; }

  .ol-real { padding: 96px 0 88px; background: #F7F8F6; }
  .ol-real-kop { display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; margin-bottom: 28px; }
  .ol-real-kop h2 { margin: 0 0 6px; font: 800 clamp(1.9rem, 3.2vw, 2.6rem)/1.1 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.03em; color: #1A1A1A; }
  .ol-real-kop p { margin: 0; font: 400 16px var(--font-inter), system-ui, sans-serif; color: #545454; }
  .ol-real-kop a { flex: none; font: 700 15px var(--font-montserrat), system-ui, sans-serif; color: #7AB54E; text-decoration: none; transition: color .2s ease; }
  .ol-real-kop a:hover { color: #1A1A1A; }
  .ol-real-kop a:focus-visible { outline: 2px solid #9BCB6C; outline-offset: 3px; border-radius: 4px; }
  .ol-real-rij { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 18px; }
  .ol-real-kaart { position: relative; display: block; aspect-ratio: 4 / 5; border-radius: 18px; overflow: hidden; text-decoration: none; box-shadow: 0 2px 16px rgba(0,0,0,0.07); transition: transform .25s ease, box-shadow .25s ease; }
  .ol-real-kaart:hover { transform: translateY(-4px); box-shadow: 0 2px 16px rgba(0,0,0,0.07), 0 28px 50px -28px rgba(26,26,26,0.5); }
  .ol-real-kaart:active { transform: translateY(-1px); }
  .ol-real-kaart:focus-visible { outline: 2px solid #9BCB6C; outline-offset: 3px; }
  .ol-real-kaart img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transition: transform .5s ease; }
  .ol-real-kaart:hover img { transform: scale(1.05); }
  .ol-real-kaart::after { content: ""; position: absolute; inset: 45% 0 0; background: linear-gradient(to top, rgba(8,12,9,0.85), transparent); }
  .ol-real-kaart span { position: absolute; z-index: 1; left: 18px; right: 18px; bottom: 16px; color: #FFFFFF; font: 800 18px var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.015em; }
  .ol-real-kaart small { display: block; margin-top: 2px; font: 500 13px var(--font-inter), system-ui, sans-serif; color: rgba(255,255,255,0.8); }

  .ol-band { padding: 44px 0; background: radial-gradient(520px 260px at 0% 100%, rgba(255,255,255,0.2), transparent 70%), #9BCB6C; }
  .ol-band-grid { display: flex; align-items: center; justify-content: space-between; gap: 32px; }
  .ol-band .ol-oog { color: rgba(11,15,12,0.7); margin-bottom: 8px; }
  .ol-band h2 { margin: 0 0 8px; font: 800 clamp(1.6rem, 2.6vw, 2.1rem)/1.1 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.028em; color: #0B0F0C; }
  .ol-band p { margin: 0 0 14px; max-width: 560px; font: 400 16px/1.6 var(--font-inter), system-ui, sans-serif; color: rgba(11,15,12,0.8); }
  .ol-band ul { display: flex; flex-wrap: wrap; gap: 8px 20px; margin: 0; padding: 0; list-style: none; }
  .ol-band li { display: inline-flex; align-items: center; gap: 8px; font: 600 14px var(--font-inter), system-ui, sans-serif; color: #0B0F0C; }
  .ol-band li svg { flex: none; width: 20px; height: 20px; padding: 3px; border-radius: 50%; background: #0B0F0C; color: #FFFFFF; }
  .ol-band-knoppen { display: flex; flex-direction: column; gap: 10px; flex: none; }
  .ol-band .ol-knop-l { border-color: #0B0F0C; color: #0B0F0C; }
  .ol-band .ol-knop-l:hover { background: #0B0F0C; color: #FFFFFF; }

  @media (max-width: 1024px) {
    .ol-hero-grid, .ol-hoofdstuk-grid, .ol-bewijs-grid { grid-template-columns: minmax(0, 1fr); gap: 44px; }
    .ol-hoofdstuk.omgekeerd .ol-figuur { order: 0; }
    .ol-bewijs-foto { min-height: 340px; }
    .ol-real-rij { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .ol-band-grid { flex-direction: column; align-items: flex-start; }
    .ol-band-knoppen { width: 100%; flex-direction: row; flex-wrap: wrap; }
  }
  @media (max-width: 640px) {
    .ol-wrap { padding: 0 16px; }
    .ol-hero { padding: 120px 0 56px; }
    .ol-hero-p { font-size: 16.5px; }
    .ol-regio { font-size: 11px; letter-spacing: .06em; }
    .ol-knoppen .ol-knop, .ol-band-knoppen .ol-knop { width: 100%; }
    .ol-bewijs { padding: 56px 0 72px; }
    .ol-kaart { padding: 28px 24px 26px; }
    .ol-hoofdstuk { padding: 72px 0; }
    .ol-hoofdstuk p { font-size: 16.5px; }
    .ol-real { padding: 72px 0 64px; }
    .ol-real-kop { flex-direction: column; align-items: flex-start; }
    .ol-real-rij { gap: 12px; }
    .ol-real-kaart span { left: 12px; bottom: 12px; font-size: 15.5px; }
  }
`;

export default function OverOnsPage() {
  const [bezoekOpen, setBezoekOpen] = useState(false);

  return (
    <PageLayout>
      <style>{CSS}</style>

      <section className="ol-hero">
        <div className="ol-wrap ol-hero-grid">
          <div>
            <p className="ol-regio">Antwerpen · Limburg · Vlaams-Brabant</p>
            <h1>Wij zijn <span>MOS-X</span></h1>
            <p className="ol-hero-p">Wij reinigen, beschermen en onderhouden daken. Zo dat de klant vooraf weet waar hij aan toe is, en wij trots kunnen zijn op elk dak dat we afleveren. Dat is geen toeval. Daarvoor is MOS&#8209;X opgericht.</p>
            <div className="ol-knoppen">
              <button type="button" className="ol-knop ol-knop-g" onClick={() => setBezoekOpen(true)}>Plan een gratis plaatsbezoek<CalendarCheck size={18} aria-hidden="true" /></button>
              <a className="ol-knop ol-knop-d" href="https://wa.me/32468352869" target="_blank" rel="noopener noreferrer">Vraag het via WhatsApp<MessageCircle size={18} aria-hidden="true" /></a>
            </div>
          </div>
          <figure className="ol-figuur">
            <img src="/images/yannick-op-dak-srgb.JPEG" alt="Yannick Gysen, oprichter van MOS-X, op een dak" />
            <figcaption>Yannick Gysen, oprichter</figcaption>
          </figure>
        </div>
      </section>

      <section className="ol-bewijs" aria-label="MOS-X in het kort">
        <div className="ol-wrap ol-bewijs-grid">
          <div className="ol-kaarten">
            <div className="ol-kaart ol-kaart-g">
              <p className="ol-oog">Klanten</p>
              <p className="ol-groot">5,0</p>
              <p className="ol-sub">op Google, alle reviews 5 sterren</p>
              <p className="ol-uitleg">Aanbevelingen ontstaan op het dak, niet in reclameslogans. Elke tevreden klant vertelt het verder.</p>
            </div>
            <div className="ol-kaart ol-kaart-l">
              <p className="ol-oog">Bekend van tv</p>
              <p className="ol-middel">vtm Lifestyle &amp; Wonen</p>
              <p className="ol-uitleg">MOS-X kwam in beeld op vtm Lifestyle &amp; Wonen. Een mooie erkenning voor ons vak, en voor wat we elke dag op de daken doen.</p>
            </div>
          </div>
          <div className="ol-bewijs-foto">
            <img src="/images/16.JPEG" alt="Een woning met een behandeld dak en de bestelwagen van MOS-X" loading="lazy" />
            <span>Vestigingen in Berlaar en Grobbendonk</span>
          </div>
        </div>
      </section>

      {hoofdstukken.map((h, i) => (
        <section key={h.titel} className={`ol-hoofdstuk ${i % 2 === 0 ? "zacht" : "wit omgekeerd"}`}>
          <div className="ol-wrap ol-hoofdstuk-grid">
            <div>
              <h2>{h.titel}</h2>
              {h.tekst.map((t) => <p key={t}>{t}</p>)}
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

      <section className="ol-real">
        <div className="ol-wrap">
          <div className="ol-real-kop">
            <div>
              <h2>Ons werk</h2>
              <p>Echte daken, echte resultaten.</p>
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

      <section className="ol-band">
        <div className="ol-wrap ol-band-grid">
          <div>
            <p className="ol-oog">Gratis plaatsbezoek</p>
            <h2>Ontmoet ons ter plaatse</h2>
            <p>Plan een plaatsbezoek. We komen langs en zeggen je eerlijk wat je dak nodig heeft, en wat niet.</p>
            <ul>
              <li><Check strokeWidth={3} aria-hidden="true" />Vrijblijvend</li>
              <li><Check strokeWidth={3} aria-hidden="true" />Snel antwoord</li>
              <li><Check strokeWidth={3} aria-hidden="true" />Vaste prijs als je doorgaat</li>
            </ul>
          </div>
          <div className="ol-band-knoppen">
            <button type="button" className="ol-knop ol-knop-l" onClick={() => setBezoekOpen(true)}>Plan een gratis plaatsbezoek<CalendarCheck size={18} aria-hidden="true" /></button>
            <a className="ol-knop ol-knop-d" href="https://wa.me/32468352869" target="_blank" rel="noopener noreferrer">Vraag het via WhatsApp<ChevronRight size={18} aria-hidden="true" /></a>
          </div>
        </div>
      </section>

      <SiteReviews />

      <PlaatsbezoekModal open={bezoekOpen} onClose={() => setBezoekOpen(false)} bron="Over ons pagina" />
    </PageLayout>
  );
}
