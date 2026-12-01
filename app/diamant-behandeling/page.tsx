"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertTriangle, CalendarCheck, Check, CheckCircle2, ChevronDown, ChevronRight, Download, Loader2, Phone, X } from "lucide-react";
import BackLink from "@/components/back-link";
import PageLayout from "@/components/page-layout";
import BeforeAfterSlider from "@/components/before-after-slider";
import HeroVertrouwen from "@/components/hero-vertrouwen";
import { PlaatsbezoekModal } from "@/components/plaatsbezoek-modal";
import WerkgebiedCheck from "@/components/werkgebied-check";
import SiteDakkleurBanner from "@/components/site-dakkleur-banner";
import SiteReviews from "@/components/site-reviews";
import { DIENST_CSS } from "@/components/dienst-stijl";
import { COATING_CSS } from "@/components/coating-stijl";
import { Tm } from "@/components/tm";
import MosmaxNaam from "@/components/mosmax-naam";
import KbTekst from "@/components/kennisbank-tekst";

const methode = [
  { titel: "Grondige dakreiniging", tekst: "Een coating hecht enkel op een proper dak. Daarom reinigen we je dak eerst grondig en verwijderen we mos, algen en vuil, zonder hoge druk." },
  { titel: "Afplakken en voorbereiding", tekst: "Ramen, zonnepanelen, veranda's, schouwen en andere onderdelen schermen we zorgvuldig af, zodat de werken veilig en netjes verlopen." },
  { titel: "Eerste coatinglaag", tekst: "Met een professionele airless spuitmachine brengen we een eerste laag MOS‑MAX aan, onze watergedragen dakcoating met antimosprimer. Zo hecht ze optimaal." },
  { titel: "Tweede coatinglaag", tekst: "Zodra de eerste laag volledig is uitgehard, brengen we een tweede laag aan in de gekozen kleur. Zo ontstaat een duurzame, egale beschermlaag." },
  { titel: "Controle en afwerking", tekst: "We verwijderen alle beschermingsmaterialen en controleren het volledige dak, zodat alles netjes wordt achtergelaten." },
];

const vervangen = [
  "Hoge investering",
  "Volledig dak uitbreken",
  "Weken wachten op materiaal",
  "Lawaai, stof en containers",
];

const coaten = [
  "Een fractie van de prijs",
  "Je bestaande dak blijft",
  "Meestal in 1 dag klaar",
  "Geen afbraak of overlast",
];

const redenen = [
  { titel: "Mos en uv slijten je pannen", tekst: "Het mos wortelt in de pan zelf en uv-straling breekt het oppervlak af. Hoe langer je wacht, hoe meer vocht de pan opneemt, en hoe duurder het werk wordt.", img: "/images/waarom-1-mos.webp", pos: "50% 50%" },
  { titel: "Pannen barsten bij vorst", tekst: "Als het oppervlak versleten is, neemt de pan water op. De vorst laat het vocht in de pan uitzetten, net zoals in asfalt, met barsten en kans op lekken tot gevolg.", img: "/images/waarom-2-barst.webp", pos: "50% 50%" },
  { titel: "Nieuw dak jaren uitstellen", tekst: "Op het juiste moment reinigen en coaten herstelt zowel de bescherming als de uitstraling van je dak. Het is een stuk goedkoper dan de pannen vervangen of een nieuw dak leggen.", img: "/images/gemoedsrust-coating.webp", pos: "50% 35%" },
];

const info: { q: string; a: string; cta?: boolean }[] = [
  { q: "Wat is dakcoating?", a: "Dakcoating betekent dat het dakoppervlak een dichte coating over de steen krijgt, zodat het minder vocht opneemt. Een onbehandeld dak neemt water op. Bevriest dat water in de winter, dan zet het uit en breekt het het oppervlak van binnenuit af. Na verloop van tijd geeft dat poreuze dakpannen, mos en in het ergste geval lekken.\n\nHet is de meest uitgebreide dakbehandeling die wij uitvoeren. Met een professionele coating krijgt het oppervlak een beschermende laag waar water van afloopt, in plaats van in de steen te trekken. Je dak blijft langer proper, kan beter tegen vorst en ziet er nog vele jaren als nieuw uit." },
  { q: "Hoe wij dakcoating uitvoeren", a: "Het werk begint altijd met een grondige dakcheck, waarbij we de dakpannen, het onderdak en de draagstructuur beoordelen. Is je dak geschikt, dan verwijderen we mos en algen, herstellen we eventuele schade en brengen we daarna de coating aan met speciaal aangepaste apparatuur.\n\nDe juiste druk, sproeikoppen en manier van aanbrengen zijn cruciaal om een coating te laten hechten en standhouden. Precies daar ligt het verschil tussen een resultaat dat vele jaren meegaat en een dat na één seizoen afbladdert.\n\nHeeft je dak alleen een opfrisbeurt nodig, dan kan een [dakreiniging](/dakreiniging) of [MOS\u2011PRO hydrofuge](/kristal-behandeling) volstaan. We raden altijd aan wat echt loont voor je dak, niet het duurste." },
  { q: "Hoeveel kost dakcoating?", a: "De prijs hangt af van de oppervlakte van je dak, de hellingshoek, de bereikbaarheid en hoeveel mos er eerst weg moet. Bereken je richtprijs in onze [prijscalculator](/#calculator). Na de inspectie krijg je een vaste prijs, geen uurtarief.\n\nOok de prijs voor een [dakreiniging](/dakreiniging) of [MOS\u2011PRO hydrofuge](/kristal-behandeling) vind je in onze prijscalculator.", cta: true },
  { q: "MOS\u2011MAX of een nieuw dak?", a: "Een volledig nieuw dak kost doorgaans €175 tot €350 per m². Zijn je dakpannen structureel in goede staat en is het onderdak intact, dan geeft een dakcoating je veel van dezelfde jaren voor een fractie van de prijs.\n\nJe spaart het milieu ook de productie van nieuwe materialen, het transport en een hoop bouwafval. Bekijk wat je dak zal kosten in onze [prijscalculator](/#calculator), of lees meer over [mos van je dak verwijderen](/dakreiniging).\n\nOverweeg je meerdere energiemaatregelen tegelijk? Ga dan na welke werken in aanmerking komen voor [Mijn VerbouwPremie](https://www.vlaanderen.be/premies-voor-renovatie/mijn-verbouwpremie) van de Vlaamse overheid. Neutraal advies over onderhoud en bouwtechniek vind je ook bij [Buildwise](https://www.buildwise.be) (het vroegere WTCB) en bij het Energiehuis van je gemeente." },
];

const resultaten = [
  { titel: "Dakreiniging en dakcoating", voor: "/images/Before bevel.jpg", na: "/images/Na bevel.jpg", info: "Bevel · van bruin naar antraciet" },
  { titel: "Dakreiniging en dakcoating", voor: "/images/herentals-voor.png", na: "/images/herentals-na.png", info: "Herentals · betonpannen" },
  { titel: "Dakreiniging en dakcoating", voor: "/images/FullSizeRender.JPEG", na: "/images/IMG_4574.JPEG", info: "Schilde · betonpannen in antraciet" },
];

const misverstanden: { q: string; a: string }[] = [
  { q: "Als mijn dak groen ziet, moet het vervangen worden.", a: "Mos groeit op het oppervlak, niet door de pan heen. Vaak is enkel de beschermlaag van je pannen versleten en gaan de pannen zelf nog jaren mee. Bij de gratis dakinspectie bekijken we hoe je dak er echt aan toe is en zeggen we eerlijk of coaten nog zin heeft." },
  { q: "Een coating kost bijna evenveel als een nieuw dak.", a: "Nee. Voor een nieuw dak betaal je nieuwe pannen, latten, folie, stellingen en vaak weken werk. Bij een coating houden we je bestaande dak en geven we het een nieuwe beschermlaag. Dat kost maar een deel van een nieuw dak. Bereken je richtprijs en zie het zelf." },
  { q: "Ik koop gewoon nieuwe pannen en vervang ze zelf.", a: "Een paar kapotte pannen vervangen kan, en dat doen we bij kleine herstellingen gewoon mee. Maar nieuwe pannen tussen oude zie je meteen, en de rest van je dak blijft verweren. Een coating pakt het hele dak in één keer aan." },
  { q: "Dat is gewoon verf die er na drie jaar afbladdert.", a: "Een dakcoating is geen gewone verf. Afbladderen komt bijna altijd door slechte voorbereiding of werken bij slecht weer. Daarom reinigen we eerst grondig, brengen we een primer aan en coaten we enkel als het droog is. Op de coating krijg je 10 jaar garantie." },
  { q: "Ik kan mijn dak zelf afspuiten.", a: "Met een gewone hogedrukreiniger spuit je de toplaag van je pannen mee weg en duw je water onder de pannen. En je staat op hoogte zonder beveiliging. Wij reinigen met aangepaste druk en de juiste uitrusting." },
  { q: "Is het mos wegschrapen niet genoeg?", a: "Schrapen haalt het zichtbare mos weg, maar de sporen blijven zitten. Zonder behandeling erna komt het mos snel terug en ben je binnen korte tijd terug bij af." },
  { q: "Mijn dak lekt niet, dus er is niks aan de hand.", a: "Schade aan een dak bouwt zich traag op. Vocht trekt in de pannen, bij vorst barsten ze, en tegen dat het binnen lekt, is de schade veel groter. Wie op tijd iets doet, betaalt minder." },
  { q: "Als mijn dak lekt, moet het hele dak vervangen worden.", a: "Niet altijd. Vaak gaat het om een paar kapotte pannen, een losse nok of een slechte aansluiting. Dat herstellen we, en daarna bekijken we samen of een coating je dak nog jaren kan laten meegaan." },
  { q: "Alle dakfirma's doen hetzelfde.", a: "Het verschil zit in wat je niet ziet: de voorbereiding, de producten, de droogtijd en wie het werk doet. Bij MOS-X krijg je één vast aanspreekpunt en vooraf een vaste prijs." },
];

const faqs: { q: string; a: string; cta?: boolean }[] = [
  { q: "Welke garantie krijg ik?", a: "Je krijgt 10 jaar garantie op de hechting van MOS‑MAX. Dat wil zeggen dat de coating aan je pannen blijft hechten en niet afbladert. Een kleur die door zon en weer wat verbleekt, valt daar niet onder." },
  { q: "Wanneer is dakcoating nodig?", a: "Wanneer betonpannen of kunstleien poreus geworden zijn en hun beschermlaag verloren hebben. Tijdens het plaatsbezoek bekijken we de staat van je dak en geven we eerlijk advies." },
  { q: "Welke daken kan je coaten?", a: "Dakcoating gebruiken we vooral op betonpannen en kunstleien. Voor andere daktypes volstaat meestal een professionele reiniging met een antimosbehandeling." },
  { q: "Wordt het dak eerst gereinigd?", a: "Ja. Voor een goede hechting reinigen we het dak eerst grondig. Pas daarna brengen we de coating aan." },
  { q: "Kan ik een andere kleur kiezen?", a: "Ja. Je kiest uit 7 kleuren: zwart, antraciet, bruin, aubergine, rood, terra en fondant. Met onze dakkleur-tool zie je vooraf hoe je dak eruit zal zien." },
  { q: "Wat kost een dakcoating?", a: "De prijs hangt af van de oppervlakte, de bereikbaarheid en de staat van je dak. Bereken vrijblijvend je richtprijs, dan weet je meteen waar je aan toe bent.", cta: true },
];


function WhatsAppIcoon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

const VS_CSS = `
  .dc-vs { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; }
  .dc-kaart { padding: 32px; border-radius: 20px; border: 1px solid #E5E7EB; background: #FFFFFF; box-shadow: 0 2px 16px rgba(0,0,0,0.07); }
  .dc-kaart.goed { border-color: #CFE5B8; box-shadow: 0 2px 16px rgba(0,0,0,0.07), 0 0 0 3px rgba(155,203,108,0.15); }
  .dc-kaart h3 { margin: 0 0 18px; display: flex; align-items: center; gap: 10px; font-size: 19px; font-weight: 800; letter-spacing: -0.02em; color: #1A1A1A; font-family: var(--font-montserrat), system-ui, sans-serif; }
  .dc-label { padding: 4px 10px; border-radius: 999px; font-size: 11px; font-weight: 800; letter-spacing: 0.1em; text-transform: uppercase; background: #9BCB6C; color: #FFFFFF; }
  .dc-kaart ul { margin: 0; padding: 0; list-style: none; display: grid; gap: 12px; }
  .dc-kaart li { display: flex; align-items: flex-start; gap: 12px; font-size: 15.5px; line-height: 1.5; color: #1A1A1A; font-family: var(--font-inter), system-ui, sans-serif; }
  .dc-kaart li svg { flex: none; margin-top: 2px; }
  .dc-kaart:not(.goed) li { color: #545454; }
  @media (max-width: 960px) { .dc-vs { grid-template-columns: minmax(0, 1fr); gap: 16px; } .dc-kaart { padding: 24px; } }
`;

export default function DakcoatingPage() {
  const [openMv, setOpenMv] = useState<number | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [bezoekOpen, setBezoekOpen] = useState(false);
  const [openInfo, setOpenInfo] = useState<number | null>(null);
  const [openNu, setOpenNu] = useState<number | null>(null);
  const [openStap, setOpenStap] = useState<number | null>(null);
  const [belStatus, setBelStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");

  async function belMij(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBelStatus("sending");
    const fd = new FormData(e.currentTarget);
    fd.set("dienst", "dakcoating");
    fd.set("bericht", "Aanvraag gratis dakinspectie (dakcoating)");
    try {
      const res = await fetch("/api/contact", { method: "POST", body: fd });
      setBelStatus(res.ok ? "ok" : "error");
    } catch {
      setBelStatus("error");
    }
  }


  return (
    <PageLayout>
      <style>{DIENST_CSS + COATING_CSS + VS_CSS}</style>

      {/* Hero */}
      <section className="do-hero dc-hero">
        <video src="/videos/dakcoating-kaart.mp4" autoPlay muted loop playsInline preload="auto" aria-hidden="true" />
        <div className="do-wrap">
          <div className="do-hero-tekst">
            <BackLink href="/#diensten" dark />
            <p className="do-kruimel"><Link href="/">Home</Link><ChevronRight size={13} color="#9BCB6C" /><Link href="/#diensten">Diensten</Link><ChevronRight size={13} color="#9BCB6C" />MOS‑MAX dakcoating</p>
            <p className="do-oog">MOS‑MAX<Tm t="™" /> dakcoating</p>
            <h1 className="do-h1 dc-h1"><b>Je dak gaat tot</b> <b><em>15 jaar langer mee.</em></b></h1>
            <p className="do-p">MOS‑MAX is onze eigen dakcoating. Ze vernieuwt en beschermt je bestaande dak, zonder dat je dakpannen moet vervangen. Zo geef je geschikte dakpannen een tweede&nbsp;leven.</p>
            <ul className="dc-hero-vink">
              <li><i><Check size={14} strokeWidth={3.2} /></i>Je dak ziet er weer als nieuw uit, en gaat jaren mee</li>
              <li><i><Check size={14} strokeWidth={3.2} /></i>Tot 10 jaar garantie op de coating</li>
              <li><i><Check size={14} strokeWidth={3.2} /></i>Je stelt een nieuw dak uit, of vermijdt het helemaal</li>
            </ul>
            <div className="do-hero-knoppen">
              <Link className="do-knop do-knop-g mx-glow" href="/#calculator">Bereken je prijs in 60 seconden<ChevronRight size={17} /></Link>
              <button type="button" className="do-knop do-knop-d" onClick={() => setBezoekOpen(true)}><CalendarCheck size={17} />Plan een gratis plaatsbezoek</button>
            </div>
            <HeroVertrouwen />
          </div>
        </div>
      </section>

      {/* Werkgebied */}
      <WerkgebiedCheck />

      {/* Waarom */}
      <section className="do-sectie do-wit">
        <div className="do-wrap do-waarom">
          <div className="do-slider">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img loading="lazy" src="/images/IMG_4584 Vooraanzicht dakcoating.JPEG" alt="Dak met een nieuwe coating in antraciet, van bovenaf gezien" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover", display: "block" }} />
          </div>
          <div>
            <p className="do-oog">Waarom coaten?</p>
            <h2 className="do-h2">Je dak opnieuw beschermd. <span style={{ display: "block" }}>En weer als nieuw.</span></h2>
            <div className="do-uitleg">
              <p className="do-p">Na jaren regen, zon en vorst verliezen dakpannen hun beschermlaag. Ze worden poreus, nemen meer vocht op, verkleuren en mos krijgt sneller vat.</p>
              <p className="do-p">Onze MOS‑MAX dakcoating sluit de poriën van je dakpannen af en voorziet ze van een nieuwe fabriekslaag. Je dakpannen krijgen opnieuw een mooie, egale kleur en je dak ziet er weer als nieuw uit. Zo gaat je dak jaren langer mee, zonder dat je het hoeft te vervangen.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Garantie */}
      <section className="do-sectie do-zacht">
        <div className="do-wrap">
          <div className="do-garantie">
            <div className="do-zegel" aria-hidden="true"><div><b>10</b><small>jaar<span className="zg-x"> garantie</span></small></div></div>
            <div>
              <p className="do-oog">Onze garantie</p>
              <h2>10&nbsp;jaar garantie <span>op de hechting.</span></h2>
              <p className="do-p" style={{ maxWidth: 560 }}>MOS‑MAX blijft 10&nbsp;jaar hechten aan je pannen en bladert niet af.</p>
            </div>
            <Link className="do-knop do-knop-g" href="/#calculator">Bereken je richtprijs<ChevronRight size={17} /></Link>
          </div>
        </div>
      </section>

      {/* Vervangen of coaten */}
      <section className="do-sectie do-wit">
        <div className="do-wrap">
          <div className="do-kop">
            <div>
              <p className="do-oog">Vervangen of coaten?</p>
              <h2 className="do-h2">Een vernieuwd dak, <span>zonder renovatie.</span></h2>
            </div>
            <p className="do-p">Is je dak nog gezond? Dan geeft MOS‑MAX het een tweede&nbsp;leven.</p>
          </div>
          <div className="dc-vs">
            <div className="dc-kaart">
              <h3>Dak vervangen</h3>
              <ul>{vervangen.map((t) => <li key={t}><X size={18} color="#8E8E89" aria-hidden="true" />{t}</li>)}</ul>
            </div>
            <div className="dc-kaart goed">
              <h3>Dak coaten <span className="dc-label">Slimmer</span></h3>
              <ul>{coaten.map((t) => <li key={t}><CheckCircle2 size={18} color="#9BCB6C" aria-hidden="true" />{t}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      {/* Werkwijze */}
      <section className="do-sectie do-donker dc-mw">
        <div className="do-wrap dc-mw-grid">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="dc-mw-foto" src="/images/IMG_4581 achteraanzicht coating.JPEG" alt="Dak na een dakcoating door MOS-X, van bovenaf gezien" loading="lazy" decoding="async" />
          <div className="dc-mw-kader">
            <p className="do-oog">Onze werkwijze</p>
            <h2 className="do-h2 dc-mw-titel">Zo coaten we <span>jouw dak.</span></h2>
            <div className="do-stappen">
              {methode.map((s, i) => {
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
              <button type="button" className="do-knop do-knop-d" onClick={() => setBezoekOpen(true)}><CalendarCheck size={17} />Gratis plaatsbezoek</button>
            </div>
          </div>
        </div>
      </section>

      {/* Over de naam MOS-MAX */}
      <MosmaxNaam />

      {/* Waarom nu */}
      <section className="do-sectie do-wit">
        <div className="do-wrap">
          <div className="dc-nu-kop">
            <h2 className="do-h2 dc-nu-titel">Waarom loont het om je dak <span>nu te behandelen?</span></h2>
            <p className="do-p">Drie redenen waarom wachten meer kost dan iets doen.</p>
          </div>
          <div className="dc-nu">
            {redenen.map((r, i) => (
              <article key={r.titel} className={openNu === i ? "dc-nu-kaart open" : "dc-nu-kaart"}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={r.img} alt="" loading="lazy" decoding="async" width={800} height={540} style={{ objectPosition: r.pos }} />
                <button type="button" className="dc-nu-knop" aria-expanded={openNu === i} onClick={() => setOpenNu(openNu === i ? null : i)}>
                  <span className="dc-nu-nr">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{r.titel}</h3>
                  <ChevronDown size={20} className="do-pijl" aria-hidden="true" />
                </button>
                <div className="dc-acc-tekst"><div><p className="dc-nu-p">{r.tekst}</p></div></div>
              </article>
            ))}
          </div>
          <div className="dc-knoppen dc-knoppen-midden">
            <Link className="do-knop do-knop-g mx-glow" href="/#calculator">Bereken mijn richtprijs<ChevronRight size={17} /></Link>
            <button type="button" className="do-knop do-knop-licht" onClick={() => setBezoekOpen(true)}><CalendarCheck size={17} />Plan een gratis plaatsbezoek</button>
          </div>
        </div>
      </section>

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
          <div className="dc-knoppen dc-knoppen-midden">
            <Link className="do-knop do-knop-g mx-glow" href="/#calculator">Bereken mijn richtprijs<ChevronRight size={17} /></Link>
            <button type="button" className="do-knop do-knop-licht" onClick={() => setBezoekOpen(true)}><CalendarCheck size={17} />Plan een gratis plaatsbezoek</button>
          </div>
        </div>
      </section>

      {/* Dakkleur-tool */}
      <div className="dc-dkb"><SiteDakkleurBanner /></div>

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
                  <div className="dc-acc-tekst"><div><p>{m.a}</p></div></div>
                </div>
              );
            })}
          </div>
          <div className="dc-knoppen dc-knoppen-midden">
            <Link className="do-knop do-knop-g mx-glow" href="/#calculator">Bereken mijn richtprijs<ChevronRight size={17} /></Link>
            <button type="button" className="do-knop do-knop-licht" onClick={() => setBezoekOpen(true)}><CalendarCheck size={17} />Plan een gratis plaatsbezoek</button>
          </div>
        </div>
      </section>

      {/* Uitleg + terugbelkaart */}
      <section className="do-sectie do-wit">
        <div className="do-wrap dc-info">
          <div>
            <p className="do-oog">MOS‑MAX<Tm t="™" /> dakcoating</p>
            <h2 className="do-h2">Dakcoating gemaakt voor <span>het Belgische weer.</span></h2>
            <p className="do-p" style={{ marginTop: 16 }}>Een professionele dakcoating geeft je dak nieuw leven en betere bescherming tegen vocht, vorst en aangroei, aangepast aan het klimaat dat we in België echt&nbsp;hebben.</p>
            <div className="dc-acc">
              {info.map((f, i) => {
                const open = openInfo === i;
                return (
                  <div key={f.q} className={open ? "dc-acc-item open" : "dc-acc-item"}>
                    <button type="button" aria-expanded={open} onClick={() => setOpenInfo(open ? null : i)}>
                      {f.q}
                      <ChevronDown size={20} className="do-pijl" aria-hidden="true" />
                    </button>
                    <div className="dc-acc-tekst"><div>
                      {f.a.split("\n\n").map((t) => <p key={t.slice(0, 24)}><KbTekst t={t} /></p>)}
                      {f.cta && <Link className="do-knop do-knop-g" href="/#calculator">Bereken je richtprijs<ChevronRight size={16} /></Link>}
                    </div></div>
                  </div>
                );
              })}
            </div>
            <div className="do-asbest dc-asbest-smal">
              <div>
                <i><AlertTriangle size={20} color="#9BCB6C" /></i>
                <span><b>Oudere kunstleien?</b><small>Die kunnen asbest bevatten. Check het gratis.</small></span>
              </div>
              <a className="do-knop do-knop-g" style={{ height: 46 }} href="/downloads/MOS-X-asbestchecklist.pdf" download><Download size={17} />Download de checklist</a>
            </div>
          </div>

          <aside className="dc-bel" aria-label="Vraag een gratis dakinspectie aan">
            <p className="dc-bel-oog">Gratis dakinspectie</p>
            <h3 className="dc-bel-titel">Komt mijn dak in&nbsp;aanmerking?</h3>
            <p className="dc-bel-sub">We bekijken gratis of je dak geschikt is en je krijgt meteen een vaste prijs. Laat je naam en nummer achter, dan bellen we je.</p>
            {belStatus === "ok" ? (
              <p className="dc-bel-ok" role="status">Bedankt! We bellen je snel om je gratis dakinspectie in te plannen.</p>
            ) : (
              <form onSubmit={belMij}>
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

      {/* FAQ */}
      <section className="do-sectie do-wit">
        <div className="do-wrap">
          <div className="dc-mv-kop">
            <p className="do-oog">Veelgestelde vragen</p>
            <h2 className="do-h2">Alles over <span>MOS‑MAX<Tm t="™" /> dakcoating.</span></h2>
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
              <a className="do-knop do-knop-g" href="https://wa.me/32468352869?text=Hallo%2C%20ik%20heb%20een%20vraag%20over%20dakcoating." target="_blank" rel="noopener noreferrer"><WhatsAppIcoon />Stel je vraag</a>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <SiteReviews />

      {/* Afsluiter: richtprijs */}
      <section className="do-sectie do-zacht dc-eind-sectie">
        <div className="do-wrap">
          <div className="dc-eind">
            <div className="dc-eind-tekst">
              <p className="do-oog">Klaar in 60 seconden</p>
              <h2>Wat kost een dakcoating <span>voor jouw dak?</span></h2>
              <p className="dc-eind-p">Bereken online meteen je richtprijs. Gratis en vrijblijvend.</p>
              <ul className="dc-eind-lijst">
                <li><Check size={15} strokeWidth={3} aria-hidden="true" />Je ziet meteen je prijs, vrijblijvend</li>
                <li><Check size={15} strokeWidth={3} aria-hidden="true" />Je bespaart tijd én geld</li>
                <li><Check size={15} strokeWidth={3} aria-hidden="true" />Je vergelijkt de opties voor je beslist</li>
              </ul>
              <div className="dc-eind-knoppen">
                <Link className="do-knop do-knop-g mx-glow dc-eind-hoofd" href="/#calculator">Bereken mijn richtprijs<ChevronRight size={18} /></Link>
                <button type="button" className="do-knop do-knop-d" onClick={() => setBezoekOpen(true)}><CalendarCheck size={17} />Gratis plaatsbezoek</button>
              </div>
            </div>
            <div className="dc-eind-media">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="dc-eind-foto" src="/images/IMG_4584 Vooraanzicht dakcoating.JPEG" alt="Woning met een vers gecoat dak" loading="lazy" decoding="async" />
            </div>
          </div>
        </div>
      </section>

      <PlaatsbezoekModal open={bezoekOpen} onClose={() => setBezoekOpen(false)} defaultDienst="Dakcoating" bron="Dakcoating pagina" />
    </PageLayout>
  );
}
