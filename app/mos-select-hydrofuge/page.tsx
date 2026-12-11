"use client";

import { useState } from "react";
import Link from "next/link";
import { Tm } from "@/components/tm";
import { CalendarCheck, Check, ChevronDown, ChevronRight, Loader2, Phone } from "lucide-react";
import BackLink from "@/components/back-link";
import PageLayout from "@/components/page-layout";
import BeforeAfterSlider from "@/components/before-after-slider";
import HeroVertrouwen from "@/components/hero-vertrouwen";
import { PlaatsbezoekModal } from "@/components/plaatsbezoek-modal";
import WerkgebiedCheck from "@/components/werkgebied-check";
import SiteReviews from "@/components/site-reviews";
import { DIENST_CSS } from "@/components/dienst-stijl";
import { COATING_CSS } from "@/components/coating-stijl";
import { MM_CSS } from "@/components/mosmax-sfeer";
import { useZweven } from "@/components/use-zweven";
import { useTelefoonCheck } from "@/components/telefoon-check";


const info: { q: string; a: React.ReactNode }[] = [
  { q: "Hoe MOS‑SELECT werkt", a: (<>
    <p>Betonpannen zijn poreus. Na verloop van tijd slijt de toplaag en begint de pan water op te nemen in plaats van het te laten aflopen. Een vochtige pan is een voedingsbodem voor mos, algen en korstmos, en in de winter bevriest het water en zet het uit in de poriën. Het is die vorst die de pan uiteindelijk voorgoed afbreekt. MOS‑SELECT trekt in de bovenste millimeters van de pan en maakt ze waterafstotend, zodat het water afparelt en de poriën de hele winter droog blijven.</p>
    <p>Het werk start altijd met een grondige <Link href="/dakreiniging">dakreiniging</Link>, met een druk die aangepast is aan je dak, en een antimosbehandeling. Daarna brengen we het middel in één laag aan op een volledig droge pan. Je dak houdt zijn eigen kleur en look. Twijfel je wat je dak echt nodig heeft, begin dan met een <Link href="/#dakcontrole">gratis dakcontrole</Link>.</p>
  </>) },
  { q: "Wanneer je beter iets anders kiest", a: (<>
    <p>We zeggen vaker nee dan mensen denken. MOS‑SELECT gaat ervan uit dat de pan nog een stevig oppervlak heeft. Brokkelt het oppervlak af tussen je vingers, dan heeft de behandeling weinig zin. Hetzelfde geldt voor daken met veel gebarsten pannen, een slecht onderdak of zichtbare lekken. Daar helpt geen enkele behandeling, en dan weet je dat beter meteen.</p>
    <p>Ook het soort pan telt. Het middel moet in de pan kunnen trekken. Geglazuurde of heel gladde pannen nemen niets op, en natuurleien hebben het niet nodig. Dan heeft een hydrofuge geen zin, en zeggen we je dat ook.</p>
    <p>Is je dak ouder of verweerd, maar nog structureel gezond, dan is de <Link href="/mos-max-dakcoating">MOS‑MAX dakcoating</Link> meestal de betere keuze. Die bouwt een volledig nieuw oppervlak op en gaat een stuk langer mee. Heb je enkel mos op een verder jong dak, dan kan MOS‑SELECT volstaan. Het mos moet sowieso eerst weg, en daarna moet de pan beschermd worden, anders blijven de poriën open.</p>
  </>) },
  { q: "Prijs en levensduur", a: (<>
    <p>De prijs hangt af van de staat van je dak, de helling, de bereikbaarheid en hoeveel mos er weg moet. De dakreiniging zit altijd in de prijs. MOS‑SELECT kost minder dan een dakcoating op hetzelfde dak, en een nieuw dak kost al snel een veelvoud.</p>
    <p>Op een dak in goede staat werkt de behandeling 5 à 7 jaar, en je krijgt 5 jaar garantie op de werking. Daarna kan je ze gewoon herhalen. Zolang de structuur gezond is, is er weinig reden om een dak te vervangen dat er gewoon wat moe uitziet. Je <Link href="/#calculator">richtprijs bereken je in 60 seconden</Link>, en na het plaatsbezoek krijg je een vaste prijs.</p>
  </>) },
];

const misverstanden: { q: string; a: string }[] = [
  { q: "Hydrofuge en een coating zijn hetzelfde.", a: "Nee. Hydrofuge is een dun, kleurloos middel dat in de pan trekt en ze waterafstotend maakt. Het vormt geen nieuwe laag zoals een coating, en je pannen houden hun originele uitzicht en ruwe oppervlak. De bescherming gaat normaal 5 à 7 jaar mee. Een hydrofuge is daarom een eenvoudigere en goedkopere oplossing voor nieuwere daken in goede staat, maar gaat minder lang mee dan een coating.\n\nOmdat de behandeling kleurloos is, kies je een hydrofuge ook als je het uitzicht van je dak wil behouden. Heb je meerkleurige pannen of een tint die je mooi vindt, dan blijft die zoals ze is. Een coating geeft je dak één egale kleur." },
  { q: "Het kost bijna evenveel als een nieuw dak.", a: "Nee. Een nieuw dak betekent nieuwe pannen, latten, folie, stellingen en weken werk. Een hydrofuge kost maar een klein deel daarvan, en de dakreiniging zit er al in." },
  { q: "Het houdt maar een paar jaar, dan is het mos terug.", a: "Op een dak in goede staat gaat een hydrofuge 5 à 7 jaar mee. Omdat de pan droog blijft, krijgt mos veel minder kans om zich vast te zetten. En je krijgt 5 jaar garantie op de werking." },
  { q: "Nieuwere dakpannen hebben niets nodig.", a: "Ook nieuwe pannen verliezen na enkele jaren hun beschermlaag van de fabriek. Net dan is hydrofuge het meest zinvol: de pan is nog gezond, en zo blijft ze langer droog en mosvrij." },
  { q: "Ik koop het middel en doe het zelf.", a: "Dat kan, maar het resultaat hangt af van de voorbereiding. Het dak moet eerst grondig gereinigd en volledig droog zijn, en het middel moet gelijkmatig aangebracht worden. Bovendien sta je op hoogte zonder beveiliging. Wij doen het met de juiste uitrusting, en je krijgt garantie." },
  { q: "Is het mos wegschrapen niet beter?", a: "Schrapen haalt het zichtbare mos weg, maar de sporen blijven zitten en de pan blijft water opnemen. Zonder behandeling erna komt het mos snel terug." },
  { q: "Er is geen haast, het dak ziet er goed uit.", a: "Net daarom. Hydrofuge werkt enkel zolang het oppervlak van de pan nog gezond is. Wacht je te lang, dan is dat oppervlak versleten en heb je een coating nodig, en die kost meer." },
];

const resultaten = [
  { voor: "/images/koningshooikt-voor.jpg", na: "/images/koningshooikt-na.jpg" },
  { voor: "/images/olen-voor.png", na: "/images/olen-na.png" },
  { voor: "/images/Voor dakreiniging slider.png", na: "/images/Na dakreiniging slider.png" },
];

const faqs: { q: string; a: string; cta?: boolean }[] = [
  { q: "Welke garantie krijg ik?", a: "Je krijgt 5 jaar garantie op de werking van de MOS‑SELECT behandeling: je pannen blijven waterafstotend." },
  { q: "Welke daken zijn geschikt?", a: "Voor daken met poreuze pannen die nog niet verkleurd of verweerd zijn, meestal tot zo’n 10 jaar oud. Geglazuurde of heel gladde pannen nemen het middel niet op. Bij het plaatsbezoek kijken we of je dak geschikt is." },
  { q: "Verandert mijn dak van kleur?", a: "Nee. Het middel is kleurloos. Je dak houdt zijn originele kleur en uitzicht, ook als je meerkleurige pannen hebt." },
  { q: "Wordt het dak eerst gereinigd?", a: "Ja, de dakreiniging zit altijd inbegrepen. We brengen de hydrofuge pas aan als het dak volledig droog is." },
  { q: "Hoelang gaat het mee?", a: "Op een dak in goede staat gaat een hydrofuge 5 à 7 jaar mee. Daarna kan je de behandeling gewoon herhalen." },
  { q: "Wat kost een hydrofuge?", a: "De prijs hangt af van de oppervlakte, de bereikbaarheid en de staat van je dak. Bereken vrijblijvend je richtprijs, dan weet je meteen waar je aan toe bent.", cta: true },
];

const beeld = [
  { titel: "Bovenaan: onbehandeld", tekst: "Het water trekt in de dakpan, waardoor deze donker kleurt. Het opgenomen vocht creëert gunstige omstandigheden voor mos en algen en kan bij vriesweer bijdragen aan vorstschade." },
  { titel: "Onderaan: met MOS‑SELECT", tekst: "Het water parelt af en loopt van de dakpan. De pan neemt minder vocht op, waardoor mos en algen minder kans krijgen en het risico op vorstschade vermindert." },
];

const PLUS_CSS = `
  .mp-beeld-grid { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr); gap: 72px; align-items: center; }
  .mp-beeld-intro { margin-top: 16px; max-width: 600px; color: rgba(255,255,255,0.75) !important; text-wrap: balance; }
  .mp-beeld-intro span { display: inline; }
  .mp-stappen { margin-top: 26px; }
  .mp-beeld-slot { margin: 20px 0 0; font: 500 15.5px/1.5 var(--font-inter), system-ui, sans-serif; color: #FFFFFF; white-space: nowrap; }
  .mp-beeld-video { position: relative; justify-self: center; width: 100%; max-width: 300px; aspect-ratio: 9 / 16; overflow: hidden; border-radius: 22px; background: #0B0F0C;
    border: 1px solid rgba(155,203,108,0.35); box-shadow: 0 40px 80px -36px rgba(0,0,0,0.8), 0 0 0 6px rgba(155,203,108,0.06); }
  .mp-beeld-video video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
  .mp-tag { position: absolute; left: 14px; padding: 6px 11px; border-radius: 999px; font: 700 11.5px var(--font-montserrat), system-ui, sans-serif; letter-spacing: .06em; text-transform: uppercase; box-shadow: 0 8px 18px -8px rgba(0,0,0,0.6); }
  .mp-tag-boven { top: 14px; background: rgba(11,15,12,0.82); color: #FFFFFF; }
  .mp-tag-onder { bottom: 14px; background: #9BCB6C; color: #FFFFFF; }
  @media (max-width: 960px) { .mp-beeld-grid { grid-template-columns: minmax(0, 1fr); gap: 40px; } .mp-beeld-grid { gap: 0; } .mp-beeld-grid > div:first-child { display: contents; } .mp-beeld-grid > div:first-child > * { order: 3; } .mp-beeld-grid > div:first-child > :nth-child(-n+3) { order: 1; } .mp-beeld-video { order: 2; max-width: 280px; margin: 28px auto 4px; } .mp-beeld-intro span { display: inline; } .mp-beeld-slot { white-space: normal; } }
  .mp-hero::after { display: none; }
  .mp-acc a { color: #1A1A1A; font-weight: 500; text-decoration: none; background: linear-gradient(#9BCB6C, #9BCB6C) 0 100% / 100% 2px no-repeat; transition: color .15s ease; }
  .mp-acc a:hover { color: #7AB54E; }
  .mp-acc a:focus-visible { outline: 2px solid #9BCB6C; outline-offset: 2px; border-radius: 2px; }
  .mp-hero-foto { position: absolute; top: 0; right: 0; bottom: 0; width: 50%; height: 100%; object-fit: cover; object-position: 40% center; z-index: -2; }
  @media (max-width: 960px) { .mp-hero-foto { width: 100%; } }
  @media (max-width: 640px) { .mp-hero .dc-h1 { font-size: calc((100vw - 32px) / 12.2); } }
`;

function WhatsAppIcoon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export default function HydrofugePage() {
  const [openInfo, setOpenInfo] = useState<number | null>(null);
  const [openBeeld, setOpenBeeld] = useState<number | null>(null);
  const [openMv, setOpenMv] = useState<number | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [bezoekOpen, setBezoekOpen] = useState(false);
  const tel = useTelefoonCheck(undefined, true, true);
  const [belStatus, setBelStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  useZweven();

  async function belMij(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBelStatus("sending");
    const fd = new FormData(e.currentTarget);
    fd.set("dienst", "hydrofuge");
    fd.set("bericht", "Aanvraag gratis dakinspectie (hydrofuge)");
    try {
      const res = await fetch("/api/contact", { method: "POST", body: fd });
      setBelStatus(res.ok ? "ok" : "error");
    } catch {
      setBelStatus("error");
    }
  }

  return (
    <PageLayout>
      <style>{DIENST_CSS + COATING_CSS + PLUS_CSS + MM_CSS}</style>
      <div className="mm-pagina">

      {/* Hero */}
      <section className="do-hero dc-hero mp-hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="mp-hero-foto" src="/images/mos-plus-hero.webp" alt="" fetchPriority="high" />
        <div className="do-wrap">
          <div className="do-hero-tekst">
            <BackLink href="/#diensten" dark />
            <p className="do-kruimel"><Link href="/">Home</Link><ChevronRight size={13} color="#9BCB6C" /><Link href="/#diensten">Diensten</Link><ChevronRight size={13} color="#9BCB6C" />MOS‑SELECT hydrofuge</p>
            <p className="do-oog">MOS‑SELECT<Tm t="™" /> hydrofuge</p>
            <h1 className="do-h1 dc-h1"><b>Bescherm je dak tegen</b> <b><em>vocht, mos en vorst.</em></b></h1>
            <p className="do-p">MOS&#8209;SELECT<Tm t="™" /> is een kleurloos beschermingsproduct. Na een grondige reiniging brengen we het aan op je pannen: ze worden waterafstotend en zijn beschermd tegen vocht, mos en vorst. Ideaal voor daken tot zo&rsquo;n 10&nbsp;jaar&nbsp;oud.</p>
            <ul className="dc-hero-vink">
              <li><i><Check size={14} strokeWidth={3.2} /></i>5 jaar garantie op je behandeling</li>
              <li><i><Check size={14} strokeWidth={3.2} /></i>Kleurloos, ook voor meerkleurige pannen</li>
              <li><i><Check size={14} strokeWidth={3.2} /></i>De tussenstap tussen reiniging en coating</li>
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

      {/* Uitleg + terugbelkaart */}
      <section className="do-sectie do-wit">
        <div className="do-wrap dc-info">
          <div>
            <p className="do-oog">MOS‑SELECT<Tm t="™" /> hydrofuge</p>
            <h2 className="do-h2">Wanneer loont MOS‑SELECT, <span>en wanneer niet?</span></h2>
            <p className="do-p" style={{ marginTop: 16 }}>MOS‑SELECT is de juiste keuze als je dak vijf tot tien jaar oud is: je pannen zijn poreus, maar nog niet verkleurd of verweerd, en de beschermende fabriekslaag is nog intact. Het middel legt geen nieuwe laag óp je pannen, maar trekt erin en maakt ze waterafstotend. De bescherming is niet blijvend: na vijf à zeven jaar is ze uitgewerkt en kan je de behandeling herhalen. Hieronder lees je wat MOS‑SELECT doet, voor welke daken het geschikt is en wat het&nbsp;kost.</p>
            <div className="dc-acc">
              {info.map((f, i) => {
                const open = openInfo === i;
                return (
                  <div key={f.q} className={open ? "dc-acc-item open" : "dc-acc-item"}>
                    <button type="button" aria-expanded={open} onClick={() => setOpenInfo(open ? null : i)}>
                      {f.q}
                      <ChevronDown size={20} className="do-pijl" aria-hidden="true" />
                    </button>
                    <div className="dc-acc-tekst mp-acc"><div>{f.a}</div></div>
                  </div>
                );
              })}
            </div>
          </div>

          <aside className="dc-bel" aria-label="Vraag een gratis dakinspectie aan">
            <p className="dc-bel-oog">Gratis dakinspectie</p>
            <h3 className="dc-bel-titel">Komt mijn dak in&nbsp;aanmerking?</h3>
            <p className="dc-bel-sub">We bekijken gratis of je dak geschikt is en je krijgt meteen een vaste prijs. Laat je naam en nummer achter, dan bellen we je.</p>
            {belStatus === "ok" ? (
              <p className="dc-bel-ok" role="status">Bedankt! We bellen je snel om je gratis dakinspectie in te plannen.</p>
            ) : (
              <>
              <form onSubmit={belMij}>
                <input name="voornaam" placeholder="Je naam" required autoComplete="name" aria-label="Je naam" />
                <input name="telefoon" type="tel" placeholder="Je telefoonnummer" required autoComplete="tel" aria-label="Je telefoonnummer" {...tel.veld} onBlur={tel.blur} />
                <button type="submit" className="do-knop do-knop-g" disabled={belStatus === "sending"}>
                  {belStatus === "sending" ? <Loader2 size={17} className="zk-spin" /> : <CalendarCheck size={17} />}Vraag gratis inspectie aan
                </button>
                {belStatus === "error" && <p className="dc-bel-of" role="alert">Er ging iets mis. Bel ons gerust even.</p>}
              </form>
              {tel.melding && <div style={{ textAlign: "center" }}>{tel.melding}</div>}
              </>
            )}
            <p className="dc-bel-of">of</p>
            <Link className="do-knop do-knop-d" href="/#calculator">Bereken je richtprijs<ChevronRight size={16} /></Link>
            <a className="dc-bel-tel" href="tel:+32468352869"><Phone size={15} />+32 468 35 28 69</a>
          </aside>
        </div>
      </section>

      {/* Garantie */}
      <section className="do-sectie do-zacht">
        <div className="do-wrap">
          <div className="do-garantie">
            <div className="do-zegel" aria-hidden="true"><div><b>5</b><small>jaar<span className="zg-x"> garantie</span></small></div></div>
            <div>
              <p className="do-oog">Onze garantie</p>
              <h2>Wij dragen het risico, <span>niet&nbsp;jij.</span></h2>
              <p className="do-p" style={{ maxWidth: 560 }}>Op de MOS‑SELECT behandeling krijg je 5&nbsp;jaar garantie op de werking.</p>
            </div>
            <Link className="do-knop do-knop-g" href="/#calculator">Bereken je richtprijs<ChevronRight size={17} /></Link>
          </div>
        </div>
      </section>

      {/* Het verschil in beeld */}
      <section className="do-sectie do-donker mp-beeld">
        <div className="do-wrap mp-beeld-grid">
          <div>
            <p className="do-oog">Het verschil in beeld</p>
            <h2 className="do-h2">Zie zelf hoe <span>MOS‑SELECT werkt.</span></h2>
            <p className="do-p mp-beeld-intro">
              <span>In deze video gieten we water over één en dezelfde dakpan. </span>
              <span>Alleen het onderste deel is behandeld met MOS‑SELECT. </span>
              <span>Het verschil zie je meteen.</span>
            </p>
            <div className="do-stappen mp-stappen">
              {beeld.map((s, i) => {
                const open = openBeeld === i;
                return (
                  <div key={s.titel} className={open ? "do-stap open" : "do-stap"}>
                    <button type="button" aria-expanded={open} onClick={() => setOpenBeeld(open ? null : i)}>
                      <span className="do-stap-nr">{String(i + 1).padStart(2, "0")}</span>
                      {s.titel}
                      <ChevronDown size={20} className="do-pijl" aria-hidden="true" />
                    </button>
                    <div className="do-stap-tekst"><div><p>{s.tekst}</p></div></div>
                  </div>
                );
              })}
            </div>
            <p className="mp-beeld-slot">Onzichtbare bescherming, met behoud van de originele uitstraling van je dak.</p>
            <div className="dc-knoppen">
              <Link className="do-knop do-knop-g mx-glow" href="/#calculator">Bereken mijn richtprijs<ChevronRight size={17} /></Link>
              <button type="button" className="do-knop do-knop-d" onClick={() => setBezoekOpen(true)}><CalendarCheck size={17} />Gratis plaatsbezoek</button>
            </div>
          </div>
          <div className="mp-beeld-video">
            <video src="/videos/hydrofuge.mp4" poster="/images/hydrofuge-poster.jpg" autoPlay muted loop playsInline preload="metadata" aria-label="Video: water trekt in het onbehandelde deel van een dakpan en parelt af van het behandelde deel" />
            <span className="mp-tag mp-tag-boven">Onbehandeld</span>
            <span className="mp-tag mp-tag-onder">Met MOS&#8209;SELECT</span>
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
          <div className="dc-knoppen dc-knoppen-midden">
            <Link className="do-knop do-knop-g mx-glow" href="/#calculator">Bereken mijn richtprijs<ChevronRight size={17} /></Link>
            <button type="button" className="do-knop do-knop-licht" onClick={() => setBezoekOpen(true)}><CalendarCheck size={17} />Plan een gratis plaatsbezoek</button>
          </div>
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
          <div className="dc-knoppen dc-knoppen-midden">
            <Link className="do-knop do-knop-g mx-glow" href="/#calculator">Bereken mijn richtprijs<ChevronRight size={17} /></Link>
            <button type="button" className="do-knop do-knop-licht" onClick={() => setBezoekOpen(true)}><CalendarCheck size={17} />Plan een gratis plaatsbezoek</button>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="do-sectie do-wit">
        <div className="do-wrap">
          <div className="dc-mv-kop">
            <p className="do-oog">Veelgestelde vragen</p>
            <h2 className="do-h2">Alles over de <span>MOS‑SELECT<Tm t="™" /> behandeling.</span></h2>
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
              <a className="do-knop do-knop-g" href="https://wa.me/32468352869?text=Hallo%2C%20ik%20heb%20een%20vraag%20over%20hydrofuge." target="_blank" rel="noopener noreferrer"><WhatsAppIcoon />Stel je vraag</a>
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
              <h2>Wat kost een hydrofuge <span>voor jouw dak?</span></h2>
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
              <img className="dc-eind-foto" src="/images/dak-antraciet-bestelwagen.webp" alt="Verzorgd dak van bovenaf gezien" loading="lazy" decoding="async" />
            </div>
          </div>
        </div>
      </section>

      </div>

      <PlaatsbezoekModal open={bezoekOpen} onClose={() => setBezoekOpen(false)} defaultDienst="MOS‑SELECT™ hydrofuge" bron="Hydrofuge pagina" />
    </PageLayout>
  );
}
