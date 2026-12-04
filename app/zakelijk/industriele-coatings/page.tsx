import type { Metadata } from "next";
import Link from "next/link";
import { Building, Building2, CheckCircle2, ChevronRight, Clock, Cylinder, Factory, Fuel, Layers, PanelsTopLeft, Phone, ShieldCheck, Sparkles, Warehouse } from "lucide-react";
import PageLayout from "@/components/page-layout";
import JsonLd from "@/components/json-ld";
import { kruimelSchema } from "@/lib/seo";
import { DIENST_CSS } from "@/components/dienst-stijl";

export const metadata: Metadata = {
  title: "Industriële coatings voor daken, gevels en silo's",
  description:
    "MOS-X coat metalen daken, golfplaten, sandwichpanelen, platte bedrijfsdaken, metalen gevels, silo's, tanks en schoorstenen. Gratis inspectie en een duidelijke prijs vooraf.",
  alternates: { canonical: "/zakelijk/industriele-coatings" },
  openGraph: {
    title: "Industriële coatings | MOS-X",
    description: "Coating voor daken, gevels, silo's, tanks en schoorstenen. Gratis inspectie en een duidelijke prijs vooraf.",
    url: "/zakelijk/industriele-coatings",
  },
};

const daken = [
  { Icoon: Layers, titel: "Metalen daken en golfplaten" },
  { Icoon: Building2, titel: "Sandwich\u00ADpanelen" },
  { Icoon: Warehouse, titel: "Loodsen en hallen" },
  { Icoon: Building, titel: "Platte bedrijfsdaken" },
  { Icoon: PanelsTopLeft, titel: "Metalen gevels" },
  { Icoon: Cylinder, titel: "Silo's" },
  { Icoon: Fuel, titel: "Tanks" },
  { Icoon: Factory, titel: "Schoorstenen" },
];

const stappen = [
  { nr: "01", titel: "Inspectie", tekst: "We bekijken alles ter plaatse en zeggen eerlijk wat nodig is." },
  { nr: "02", titel: "Reinigen", tekst: "Vuil, mos en losse deeltjes gaan eraf, zodat de coating goed hecht." },
  { nr: "03", titel: "Herstellen", tekst: "Roestplekken, naden en schroeven pakken we eerst aan." },
  { nr: "04", titel: "Coaten", tekst: "We spuiten de coating in lagen. Dat gaat vlot en geeft een egale afwerking." },
];

const voordelen = [
  { Icoon: ShieldCheck, titel: "Goed beschermd", tekst: "Een nieuwe laag beschermt tegen roest, lekken en vervuiling." },
  { Icoon: CheckCircle2, titel: "Goedkoper dan vervangen", tekst: "Coaten kost veel minder dan vervangen of herstellen." },
  { Icoon: Clock, titel: "Weinig hinder", tekst: "We plannen in overleg, zodat je bedrijf gewoon kan blijven draaien." },
  { Icoon: Sparkles, titel: "Verzorgde uitstraling", tekst: "Een fris gebouw maakt een betere indruk op klanten en personeel." },
];

const CSS = `
  .ic-hero > img { position: absolute; top: 0; right: 0; bottom: 0; width: 50%; height: 100%; object-fit: cover; z-index: -2; }
  .ic-hero::after { display: none; }
  .ic-twee { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 64px; align-items: center; }
  .ic-twee .do-p { margin-top: 18px; }
  .ic-daken { margin: 0; padding: 0; list-style: none; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
  .ic-daken li { display: flex; align-items: center; gap: 14px; padding: 18px; border-radius: 16px; background: #F7F8F6; border: 1px solid #E5E7EB;
    font: 700 15px/1.35 var(--font-montserrat), system-ui, sans-serif; color: #1A1A1A; }
  .ic-daken i { width: 44px; height: 44px; flex: none; border-radius: 12px; display: grid; place-items: center; background: #FFFFFF; border: 1px solid #E5E7EB; color: #7AB54E; }
  .ic-stappen { margin: 32px 0 0; padding: 0; list-style: none; display: grid; gap: 10px; }
  .ic-stappen li { display: grid; grid-template-columns: 40px minmax(0, 1fr); gap: 14px; align-items: start; padding: 16px 18px 16px 14px; border-radius: 14px;
    background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); }
  .ic-stappen span { width: 40px; height: 40px; border-radius: 11px; display: grid; place-items: center; background: #9BCB6C; color: #0B0F0C; font: 800 14px var(--font-montserrat), system-ui, sans-serif; }
  .ic-stappen b { display: block; margin: 2px 0 4px; font: 700 16px var(--font-montserrat), system-ui, sans-serif; color: #FFFFFF; }
  .ic-stappen p { margin: 0; font: 400 15px/1.6 var(--font-inter), system-ui, sans-serif; color: rgba(255,255,255,0.72); text-wrap: pretty; }
  .ic-kaarten { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
  .ic-kaart { padding: 26px 24px; border-radius: 16px; background: #FFFFFF; border: 1px solid #E5E7EB; box-shadow: 0 2px 16px rgba(0,0,0,0.07); }
  .ic-kaart i { width: 44px; height: 44px; margin-bottom: 18px; border-radius: 12px; display: grid; place-items: center; background: #F2F8EC; color: #7AB54E; }
  .ic-kaart b { display: block; margin-bottom: 8px; font: 800 17px/1.25 var(--font-montserrat), system-ui, sans-serif; letter-spacing: -0.01em; color: #1A1A1A; }
  .ic-kaart p { margin: 0; font: 400 15px/1.6 var(--font-inter), system-ui, sans-serif; color: #545454; text-wrap: pretty; }
  @media (max-width: 1100px) { .ic-kaarten { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  @media (max-width: 960px) {
    .ic-hero > img { width: 100%; }
    .ic-twee { grid-template-columns: minmax(0, 1fr); gap: 36px; }
  }
  @media (max-width: 560px) {
    .ic-kaarten { grid-template-columns: minmax(0, 1fr); }
    .ic-daken { gap: 10px; }
    .ic-daken li { flex-direction: column; align-items: flex-start; gap: 10px; padding: 14px; font-size: 14px; }
    .ic-daken i { width: 38px; height: 38px; border-radius: 10px; }
  }
  @media (max-width: 360px) {
    .ic-daken li { padding: 12px; font-size: 13px; }
  }
`;

export default function IndustrieleCoatingsPage() {
  return (
    <PageLayout>
      <JsonLd data={[kruimelSchema([["Zakelijk", "/zakelijk"], ["Industriële coatings", "/zakelijk/industriele-coatings"]])]} />
      <style>{DIENST_CSS + CSS}</style>

      {/* Hero */}
      <section className="do-hero ic-hero">
        <img src="/images/industrie-coating-kaart.webp" alt="" aria-hidden="true" style={{ objectPosition: "62% 50%" }} />
        <div className="do-wrap">
          <div className="do-hero-tekst">
            <p className="do-kruimel"><Link href="/">Home</Link><ChevronRight size={13} color="#9BCB6C" /><Link href="/zakelijk">B2B</Link><ChevronRight size={13} color="#9BCB6C" />Industriële coatings</p>
            <p className="do-oog">Industriële coatings</p>
            <h1 className="do-h1">Coating voor <span>industriële gebouwen.</span></h1>
            <p className="do-p">Weer, uv-licht en vervuiling tasten de beschermlaag van je dak, gevel of silo aan. Met een nieuwe coating geven we het een tweede&nbsp;leven.</p>
            <div className="do-hero-knoppen">
              <Link className="do-knop do-knop-g mx-glow" href="/zakelijk#offerte">Vraag een offerte aan<ChevronRight size={17} /></Link>
              <a className="do-knop do-knop-d" href="tel:+32468352869"><Phone size={16} />Bel ons</a>
            </div>
          </div>
        </div>
      </section>

      {/* Wat we coaten */}
      <section className="do-sectie do-wit">
        <div className="do-wrap ic-twee">
          <div>
            <p className="do-oog">Wat we coaten</p>
            <h2 className="do-h2">Van dak <span>tot silo.</span></h2>
            <p className="do-p">Industriële gebouwen krijgen veel te verduren: regen, vorst, uv-licht en vuil uit de omgeving. Na jaren verliest de oorspronkelijke laag zijn bescherming. Dan dreigen roest en&nbsp;lekken.</p>
          </div>
          <ul className="ic-daken">
            {daken.map(({ Icoon, titel }) => (
              <li key={titel}><i><Icoon size={22} strokeWidth={1.8} aria-hidden="true" /></i>{titel}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Werkwijze */}
      <section className="do-donker">
        <div className="do-wrap do-werk">
          <div className="do-werk-foto"><img src="/images/dakbeheer-kaart.webp" alt="Luchtfoto van bedrijfsgebouwen met grote platte daken" loading="lazy" /></div>
          <div>
            <p className="do-oog">Zo werken we</p>
            <h2 className="do-h2">Gespoten, <span>niet gerold.</span></h2>
            <p className="do-p" style={{ marginTop: 18 }}>Spuiten gaat op grote oppervlakken veel sneller dan met borstel of rol. De laag komt overal even dik en droogt snel, zodat we vlot verder kunnen.</p>
            <ol className="ic-stappen">
              {stappen.map((s) => (
                <li key={s.nr}><span>{s.nr}</span><div><b>{s.titel}</b><p>{s.tekst}</p></div></li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Voordelen */}
      <section className="do-sectie do-zacht">
        <div className="do-wrap">
          <div className="do-kop">
            <div>
              <p className="do-oog">Waarom coaten</p>
              <h2 className="do-h2">Wat het je <span>bedrijf oplevert.</span></h2>
            </div>
          </div>
          <div className="ic-kaarten">
            {voordelen.map(({ Icoon, titel, tekst }) => (
              <div key={titel} className="ic-kaart"><i><Icoon size={22} strokeWidth={1.8} aria-hidden="true" /></i><b>{titel}</b><p>{tekst}</p></div>
            ))}
          </div>
        </div>
      </section>

      {/* Afsluiter */}
      <section className="do-sectie do-wit">
        <div className="do-wrap">
          <div className="do-cta">
            <div>
              <h2>Benieuwd wat je <span style={{ whiteSpace: "nowrap" }}>gebouw nodig heeft?</span></h2>
              <p>Gratis inspectie en een duidelijke prijs&nbsp;vooraf.</p>
            </div>
            <div className="do-cta-knoppen">
              <Link className="do-knop do-knop-g mx-glow" href="/zakelijk#offerte">Vraag een offerte aan<ChevronRight size={17} /></Link>
              <a className="do-knop do-knop-d" href="tel:+32468352869"><Phone size={16} />+32 468 35 28 69</a>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
