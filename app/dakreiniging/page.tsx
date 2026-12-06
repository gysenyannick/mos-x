"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertTriangle, CalendarCheck, Check, ChevronDown, ChevronRight, CloudRain, Droplets, Leaf, Download, ShieldCheck, Sparkles } from "lucide-react";
import BackLink from "@/components/back-link";
import PageLayout from "@/components/page-layout";
import BeforeAfterSlider from "@/components/before-after-slider";
import HeroVertrouwen from "@/components/hero-vertrouwen";
import { PlaatsbezoekModal } from "@/components/plaatsbezoek-modal";
import WerkgebiedCheck from "@/components/werkgebied-check";
import SiteReviews from "@/components/site-reviews";
import SiteDakcheck from "@/components/site-dakcheck";
import { DIENST_CSS } from "@/components/dienst-stijl";
import { COATING_CSS } from "@/components/coating-stijl";

const voordelen = [
  { Icoon: Leaf, titel: "Geen los mos meer op je oprit", tekst: "Bij regen en wind waaien mosbolletjes van je dak op je oprit en terras. Na een dakreiniging hoef je die niet meer telkens op te ruimen." },
  { Icoon: Droplets, titel: "Lege, vrije dakgoten", tekst: "Het mos in je dakgoten komt van je dak. Is je dak mosvrij, dan raken je goten niet meer verstopt en loopt het regenwater vlot weg." },
  { Icoon: CloudRain, titel: "Minder vochtproblemen", tekst: "Mos werkt als een spons. Het houdt water vast en kruipt tussen je pannen, waardoor er water onder kan lopen. Zonder mos blijft je dak droog." },
  { Icoon: ShieldCheck, titel: "Je dak gaat langer mee", tekst: "Mos houdt je pannen voortdurend nat. Bij vorst zet dat water uit en barsten je pannen. Een mosvrij dak droogt sneller op en gaat jaren langer mee." },
  { Icoon: Sparkles, titel: "Een frisse uitstraling", tekst: "Een proper dak geeft je hele woning een verzorgde look. Dat valt meteen op in de straat en verhoogt de waarde van je woning als je ooit verkoopt." },
];

const stappen: { titel: string; tekst: React.ReactNode }[] = [
  { titel: "Dakcontrole en voorbereiding", tekst: "We starten met een grondige controle van je dak en vervangen meteen eventuele gebroken pannen of leien." },
  { titel: "Professionele dakreiniging", tekst: "Mos, algen en vervuiling verwijderen we met een (stoom)hogedrukunit, aangevuld met een vuilfrees die ook de moeilijkste hoekjes bereikt. Zo blijft de druk laag en je dakbedekking veilig." },
  { titel: "Controle na de reiniging", tekst: "Na het reinigen controleren we het volledige dak opnieuw, zodat verborgen aandachtspunten zichtbaar worden." },
  { titel: "Antimosbehandeling", tekst: "We behandelen je dak met een preventief, biologisch afbreekbaar antimosmiddel, zodat mos minder snel terugkomt." },
  { titel: "Optioneel: extra bescherming", tekst: (<>Wil je je dak nog beter beschermen? Dan kan er na de reiniging een <Link href="/mos-select-hydrofuge">hydrofuge</Link> of een <Link href="/mos-max-dakcoating">dakcoating</Link> bij. Een hydrofuge maakt nieuwere pannen waterafstotend, een dakcoating geeft oudere pannen een nieuwe beschermlaag. We zeggen je eerlijk of dat voor jouw dak zinvol is.</>) },
  { titel: "Alles netjes achtergelaten", tekst: "We maken muren, terras en dakgoten netjes op, zodat je meteen kan genieten van een volledig verzorgd resultaat." },
];

const daktypes = [
  { naam: "Betonpannen", img: "/images/Betonpannen.jpg" },
  { naam: "Keramische pannen", img: "/images/Keramische pannen.jpg" },
  { naam: "Tegelpannen", img: "/images/Tegelpannen.jpg" },
  { naam: "Kunstleien", img: "/images/Kunstleien.png" },
  { naam: "Natuurleien", img: "/images/Leien dak.jpeg" },
  { naam: "Metalen daken", img: "/images/Metalen daken.jpg" },
];

const misverstanden: { q: string; a: string }[] = [
  { q: "Ik huur een hogedrukreiniger en doe het op zaterdag zelf.", a: "Een nat dak op hoogte is net waar de meeste dakongevallen gebeuren. Bovendien beschadig je met een gewone hogedrukreiniger makkelijk je pannen, en spuit je water onder het dak zonder het te merken.\n\nWij komen met valbeveiliging, een verzekering en mensen die dit elke dag doen. En we reinigen met een druk die past bij jouw pannen." },
  { q: "Reinigen maakt je dakpannen kapot.", a: "De verkeerde methode wel, de juiste niet. Wij reinigen met lage, aangepaste druk. Is je dak al zo poreus dat reinigen meer kwaad dan goed doet, dan zeggen we je dat bij de inspectie, en raden we een behandeling aan in plaats van een reiniging." },
  { q: "Wat is soft wash?", a: "Soft wash is een chemische behandeling die met lage druk op het dak gespoten wordt. Het middel doodt mos, algen en ander organisch materiaal.\n\nWij gebruiken het niet. Die middelen zijn schadelijk voor het milieu en lopen via je goten mee weg. Verkeerd gebruikt doen ze bovendien meer schade aan je dak en je tuin dan het mos zelf." },
  { q: "Is het mos wegschrapen niet beter?", a: "Mos op betonpannen is vaak een teken dat de gladde fabriekslaag al versleten is. Schrapen haalt het zichtbare mos weg, maar bouwt die beschermlaag niet opnieuw op. De pan blijft ruw en poreus en trekt water aan. Het is een redelijke noodoplossing voor het uitzicht, geen blijvend onderhoud." },
  { q: "Hoge druk is het beste, zo wordt het dak echt proper.", a: "Hoge druk spuit de beschermende toplaag van betonpannen weg. Gebakken pannen en metalen daken kunnen wel met druk gereinigd worden, maar met de juiste spuitkop en een druk aangepast aan het materiaal.\n\nBetonpannen hou je beter proper met een middel tegen mos en algen zodra de aangroei begint. Is de fabriekslaag versleten, dan reinig en behandel je het dak in dezelfde beurt." },
  { q: "Hoe hoger de druk, hoe properder het dak.", a: "Met te hoge druk spuit je de toplaag van je pannen weg en duw je water onder het dak. Je dak ziet er even proper uit, maar wordt sneller weer groen. Wij werken met aangepaste druk." },
];

const resultaten = [
  { voor: "/images/koningshooikt-voor.jpg", na: "/images/koningshooikt-na.jpg" },
  { voor: "/images/olen-voor.png", na: "/images/olen-na.png" },
  { voor: "/images/Voor dakreiniging slider.png", na: "/images/Na dakreiniging slider.png" },
];

const faqs: { q: string; a: string; cta?: boolean }[] = [
  { q: "Wat kost een dakreiniging?", a: "De prijs hangt af van de oppervlakte, de bereikbaarheid, hoeveel mos er op je dak zit en het type dakbedekking. Bereken vrijblijvend je richtprijs. Na het plaatsbezoek krijg je een vaste prijs: offerte = factuur.", cta: true },
  { q: "Hoe lang blijft je dak proper?", a: "Dat hangt af van de ligging van je woning, de bomen rondom en het weer. Dankzij de antimosbehandeling blijft je dak een stuk langer proper. Met het MOS-CARE™ onderhoudsplan volgen we je dak op." },
  { q: "Hoe vaak reinig je best je dak?", a: "Gemiddeld volstaat een professionele reiniging om de 7 à 10 jaar. Een dak met veel schaduw, bomen of vocht vervuilt sneller. Een controle om de 2 à 3 jaar helpt om beginnend mos op tijd te zien." },
  { q: "Wat doen jullie bewust niet?", a: "We werken nooit met extreem hoge druk, en nooit met agressieve producten zoals bleekwater, javel of chloor. Een verkeerde aanpak veroorzaakt meer schade dan ze oplost." },
  { q: "Doen jullie herstellingen?", a: "Kleine herstellingen nemen we meteen mee: gebroken pannen vervangen, nokpannen herstellen of uitcementeren, vogelwering plaatsen en kleine herstellingen aan dakgoten." },
  { q: "Wat gebeurt er met het mos?", a: "Alle losgekomen mos, vuil en resten verzamelen we en nemen we mee. Wil je het zelf gebruiken als groenafval of compost, laat het ons gerust weten." },
  { q: "Reinigen jullie asbestdaken?", a: "Nee. Asbesthoudende dakmaterialen mogen volgens de huidige regelgeving niet gereinigd worden. Bij twijfel bekijken we dit vooraf." },
];

const REINIG_CSS = `
  .dr-dc .dc-sectie { padding: 80px 0; border-top: 0; background: radial-gradient(640px 320px at 100% 0%, rgba(155,203,108,0.08), transparent 70%), #F7F8F6; }
  @media (max-width: 480px) { .dr-dc .dc-sectie { padding: 64px 0; } }
  .do-stap-tekst p a { color: #9BCB6C; font-weight: 600; text-decoration: underline; text-underline-offset: 3px; transition: color .2s ease; }
  .do-stap-tekst p a:hover { color: #FFFFFF; }
  .do-stap-tekst p a:focus-visible { outline: 2px solid #9BCB6C; outline-offset: 2px; border-radius: 2px; }
  .dr-kop { display: flex; justify-content: space-between; align-items: flex-end; gap: 40px; margin-bottom: 40px; }
  .dr-kop .do-p { max-width: 460px; }
  @media (max-width: 760px) { .dr-kop { flex-direction: column; align-items: flex-start; gap: 14px; } }
  .dr-h1 { font-size: clamp(2rem, 3.5vw, 3.1rem); }
  .do-waarom .do-h2 { font-size: clamp(1.6rem, 2.5vw, 2.15rem); }
  @media (min-width: 961px) { .do-waarom .do-h2 span { white-space: nowrap; } }
  @media (max-width: 640px) { .dc-hero .dr-h1 { font-size: 6.7vw; } }
`;

function WhatsAppIcoon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function Knoppen({ open }: { open: () => void }) {
  return (
    <div className="dc-knoppen dc-knoppen-midden">
      <Link className="do-knop do-knop-g mx-glow" href="/#calculator">Bereken mijn richtprijs<ChevronRight size={17} /></Link>
      <button type="button" className="do-knop do-knop-licht" onClick={open}><CalendarCheck size={17} />Plan een gratis plaatsbezoek</button>
    </div>
  );
}

export default function DakontmossingPage() {
  const [openVoordeel, setOpenVoordeel] = useState<number | null>(null);
  const [openStap, setOpenStap] = useState<number | null>(null);
  const [openMv, setOpenMv] = useState<number | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [bezoekOpen, setBezoekOpen] = useState(false);
  const openBezoek = () => setBezoekOpen(true);

  return (
    <PageLayout>
      <style>{DIENST_CSS + COATING_CSS + REINIG_CSS}</style>

      {/* Hero */}
      <section className="do-hero dc-hero">
        <video src="/videos/dakontmossen-hero.mp4" autoPlay muted loop playsInline preload="auto" aria-hidden="true" />
        <div className="do-wrap">
          <div className="do-hero-tekst">
            <BackLink href="/#diensten" dark />
            <p className="do-kruimel"><Link href="/">Home</Link><ChevronRight size={13} color="#9BCB6C" /><Link href="/#diensten">Diensten</Link><ChevronRight size={13} color="#9BCB6C" />Dakreiniging / dakontmossing</p>
            <p className="do-oog">Dakreiniging / dakontmossing</p>
            <h1 className="do-h1 dc-h1 dr-h1"><b>Geef je dak opnieuw</b> <b><em>een verzorgde uitstraling.</em></b></h1>
            <p className="do-p">Mos en vuil houden vocht vast en laten je dak sneller verouderen. We verwijderen ze veilig, zonder hoge druk, en beschermen je dak met een antimosbehandeling&nbsp;erna.</p>
            <ul className="dc-hero-vink">
              <li><i><Check size={14} strokeWidth={3.2} /></i>Vaste prijs vooraf, geen verrassingen</li>
              <li><i><Check size={14} strokeWidth={3.2} /></i>Antimosbehandeling altijd inbegrepen</li>
              <li><i><Check size={14} strokeWidth={3.2} /></i>Zonder hoge druk, veilig voor je pannen</li>
            </ul>
            <div className="do-hero-knoppen">
              <Link className="do-knop do-knop-g mx-glow" href="/#calculator">Bereken je prijs in 60 seconden<ChevronRight size={17} /></Link>
              <button type="button" className="do-knop do-knop-d" onClick={openBezoek}><CalendarCheck size={17} />Plan een gratis plaatsbezoek</button>
            </div>
            <HeroVertrouwen />
          </div>
        </div>
      </section>

      {/* Werkgebied */}
      <WerkgebiedCheck />

      {/* Voordelen */}
      <section className="do-sectie do-wit">
        <div className="do-wrap do-waarom">
          <div className="do-slider">
            <BeforeAfterSlider beforeSrc="/images/Before slider 2.0.png" afterSrc="/images/After slide 2.0.png" borderRadius="0" aspectRatio="4/3" />
          </div>
          <div>
            <p className="do-oog">Waarom je dak reinigen?</p>
            <h2 className="do-h2">Voorkom problemen. <span>Geniet van een verzorgd dak.</span></h2>
            <ul className="vd-acc">
              {voordelen.map(({ Icoon, titel, tekst }, i) => {
                const open = openVoordeel === i;
                return (
                  <li key={titel} className={open ? "open" : undefined}>
                    <button type="button" aria-expanded={open} aria-controls={`voordeel-${i}`} onClick={() => setOpenVoordeel(open ? null : i)}>
                      <i><Icoon size={20} color="#9BCB6C" /></i>
                      <span>{titel}</span>
                      <ChevronDown className="vd-pijl" size={18} aria-hidden="true" />
                    </button>
                    <div className="vd-tekst" id={`voordeel-${i}`}>
                      <div><p>{tekst}</p></div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="dc-knoppen">
              <Link className="do-knop do-knop-g mx-glow" href="/#calculator">Bereken mijn richtprijs<ChevronRight size={17} /></Link>
              <button type="button" className="do-knop do-knop-licht" onClick={openBezoek}><CalendarCheck size={17} />Gratis plaatsbezoek</button>
            </div>
          </div>
        </div>
      </section>

      {/* Gratis dakinspectie */}
      <div className="dr-dc"><SiteDakcheck bron="Dakreiniging gratis dakcontrole" /></div>

      {/* Werkwijze */}
      <section className="do-sectie do-donker dc-mw">
        <div className="do-wrap dc-mw-grid">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="dc-mw-foto" src="/images/IMG_5900.JPEG" alt="Vakman van MOS-X reinigt een dak, veilig gezekerd met harnas" loading="lazy" decoding="async" style={{ objectPosition: "30% 30%" }} />
          <div className="dc-mw-kader">
            <p className="do-oog">Onze werkwijze</p>
            <h2 className="do-h2 dc-mw-titel">Zo reinigen we <span>jouw dak.</span></h2>
            <div className="do-stappen">
              {stappen.map((s, i) => {
                const open = openStap === i;
                return (
                  <div key={s.titel} className={open ? "do-stap open" : "do-stap"}>
                    <button type="button" aria-expanded={open} onClick={() => setOpenStap(open ? null : i)}>
                      <span className="do-stap-nr">{String(i + 1).padStart(2, "0")}</span>
                      {s.titel}
                      <ChevronDown size={20} className="do-pijl" aria-hidden="true" />
                    </button>
                    <div className="do-stap-tekst"><div><p>{s.tekst}</p></div></div>
                  </div>
                );
              })}
            </div>
            <div className="dc-knoppen">
              <Link className="do-knop do-knop-g mx-glow" href="/#calculator">Bereken mijn richtprijs<ChevronRight size={17} /></Link>
              <button type="button" className="do-knop do-knop-d" onClick={openBezoek}><CalendarCheck size={17} />Gratis plaatsbezoek</button>
            </div>
          </div>
        </div>
      </section>

      {/* Daktypes */}
      <section className="do-sectie do-wit">
        <div className="do-wrap">
          <div className="do-kop">
            <div>
              <p className="do-oog">Welke daken?</p>
              <h2 className="do-h2">Elk dak vraagt <span>zijn eigen aanpak.</span></h2>
            </div>
            <p className="do-p">We stemmen de reiniging af op het type dakbedekking en de staat van je dak.</p>
          </div>
          <div className="do-types">
            {daktypes.map((t) => (
              // eslint-disable-next-line @next/next/no-img-element
              <div key={t.naam} className="do-type"><img src={t.img} alt={`Dak met ${t.naam.toLowerCase()}`} loading="lazy" decoding="async" /><span>{t.naam}</span></div>
            ))}
          </div>
          <div className="do-asbest">
            <div>
              <i><AlertTriangle size={20} color="#9BCB6C" /></i>
              <span><b>Asbestleien op je dak?</b><small>Die mogen we niet ontmossen. Check het met onze gratis checklist.</small></span>
            </div>
            <a className="do-knop do-knop-g" style={{ height: 46 }} href="/downloads/MOS-X-asbestchecklist.pdf" download><Download size={17} />Download de checklist</a>
          </div>
        </div>
      </section>

      {/* Misverstanden */}
      <section className="do-sectie do-zacht">
        <div className="do-wrap">
          <div className="dc-mv-kop">
            <p className="do-oog">Veelgehoorde misverstanden</p>
            <h2 className="do-h2">Wat we het <span>vaakst horen.</span></h2>
          </div>
          <div className="dc-mv">
            {misverstanden.map((m, i) => {
              const open = openMv === i;
              return (
                <div key={m.q} className={open ? "dc-mv-item open" : "dc-mv-item"}>
                  <button type="button" aria-expanded={open} onClick={() => setOpenMv(open ? null : i)}>
                    <span className="dc-mv-q"><i aria-hidden="true">«</i>{m.q}<i aria-hidden="true">»</i></span>
                    <span className="dc-mv-plus" aria-hidden="true" />
                  </button>
                  <div className="dc-acc-tekst"><div>{m.a.split("\n\n").map((t) => <p key={t.slice(0, 24)}>{t}</p>)}</div></div>
                </div>
              );
            })}
          </div>
          <Knoppen open={openBezoek} />
        </div>
      </section>

      {/* Reviews */}
      <SiteReviews />

      {/* Resultaten */}
      <section className="do-sectie do-zacht">
        <div className="do-wrap">
          <div className="do-kop">
            <div>
              <p className="do-oog">Voor en na</p>
              <h2 className="do-h2">Onze <span>resultaten.</span></h2>
            </div>
            <Link className="do-knop do-knop-licht" href="/realisaties">Bekijk alle realisaties<ChevronRight size={17} /></Link>
          </div>
          <div className="do-resultaten">
            {resultaten.map((r) => (
              <div key={r.voor} className="dc-res">
                <BeforeAfterSlider beforeSrc={r.voor} afterSrc={r.na} borderRadius="0" aspectRatio="4/3" />
              </div>
            ))}
          </div>
          <Knoppen open={openBezoek} />
        </div>
      </section>

      {/* FAQ */}
      <section className="do-sectie do-wit">
        <div className="do-wrap">
          <div className="dc-mv-kop">
            <p className="do-oog">Veelgestelde vragen</p>
            <h2 className="do-h2">Alles over <span>dakreiniging.</span></h2>
          </div>
          <div className="dc-mv">
            {faqs.map((f, i) => {
              const open = openFaq === i;
              return (
                <div key={f.q} className={open ? "dc-mv-item open" : "dc-mv-item"}>
                  <button type="button" aria-expanded={open} onClick={() => setOpenFaq(open ? null : i)}>
                    <span className="dc-mv-q">{f.q}</span>
                    <span className="dc-mv-plus" aria-hidden="true" />
                  </button>
                  <div className="dc-acc-tekst"><div>
                    <p className="dc-faq-p">{f.a}</p>
                    {f.cta && <div className="dc-faq-cta"><Link className="do-knop do-knop-g" href="/#calculator">Bereken je richtprijs<ChevronRight size={16} /></Link></div>}
                  </div></div>
                </div>
              );
            })}
            <div className="dc-faq-meer">
              <b>Staat je vraag er niet bij?</b>
              <a className="do-knop do-knop-g" href="https://wa.me/32468352869?text=Hallo%2C%20ik%20heb%20een%20vraag%20over%20een%20dakreiniging." target="_blank" rel="noopener noreferrer"><WhatsAppIcoon />Stel je vraag</a>
            </div>
          </div>
        </div>
      </section>

      {/* Afsluiter: richtprijs */}
      <section className="do-sectie do-zacht dc-eind-sectie">
        <div className="do-wrap">
          <div className="dc-eind">
            <div className="dc-eind-tekst">
              <p className="do-oog">Klaar in 60 seconden</p>
              <h2>Wat kost een dakreiniging <span>voor jouw dak?</span></h2>
              <p className="dc-eind-p">Bereken online meteen je richtprijs. Gratis en vrijblijvend.</p>
              <ul className="dc-eind-lijst">
                <li><Check size={15} strokeWidth={3} aria-hidden="true" />Je ziet meteen je prijs, vrijblijvend</li>
                <li><Check size={15} strokeWidth={3} aria-hidden="true" />Je bespaart tijd én geld</li>
                <li><Check size={15} strokeWidth={3} aria-hidden="true" />Je vergelijkt de opties voor je beslist</li>
              </ul>
              <div className="dc-eind-knoppen">
                <Link className="do-knop do-knop-g mx-glow dc-eind-hoofd" href="/#calculator">Bereken mijn richtprijs<ChevronRight size={18} /></Link>
                <button type="button" className="do-knop do-knop-d" onClick={openBezoek}><CalendarCheck size={17} />Gratis plaatsbezoek</button>
              </div>
            </div>
            <div className="dc-eind-media">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="dc-eind-foto" src="/images/mos-plus-hero.webp" alt="Pas ontmost dak met het MOS-X-bord in de tuin" loading="lazy" decoding="async" />
            </div>
          </div>
        </div>
      </section>

      <PlaatsbezoekModal open={bezoekOpen} onClose={() => setBezoekOpen(false)} defaultDienst="Dakreiniging" bron="Dakreiniging pagina" />
    </PageLayout>
  );
}
