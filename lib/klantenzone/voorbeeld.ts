import type { Klant } from "./types";

/**
 * Vaste voorbeeldklant met fictieve gegevens, zodat de klantenzone altijd te bekijken is.
 * Zolang Yannick er niets aan wijzigt, komt ze uit deze code. Na een wijziging in het beheer
 * wordt ze gewoon in de opslag bewaard, zoals elke andere klant.
 */
export const VOORBEELD_ID = "voorbeeld-sofie-peeters";

const dag = (plus: number) => {
  const d = new Date(Date.now() + plus * 86_400_000);
  return d.toISOString().slice(0, 10);
};

export function voorbeeldKlant(): Klant {
  const nu = new Date().toISOString();
  const start = dag(7);
  return {
    id: VOORBEELD_ID,
    demo: true,
    voornaam: "Sofie",
    achternaam: "Peeters (voorbeeld)",
    telefoon: "",
    email: "",
    adres: "Voorbeeldstraat 1, 2280 Grobbendonk",
    dienst: "Dakreiniging en MOS-MAX dakcoating",
    fase: "gepland",
    start: { datum: start, precisie: "dag" },
    afspraken: [{ id: "vb-a1", start: `${start}T08:00`, duurMin: 480, titel: "Start werken" }],
    fotos: [
      { id: "vb-f1", url: "/images/koningshooikt-voor.jpg", fase: "inspectie", bijschrift: "Je dak bij het plaatsbezoek", datum: nu },
    ],
    dakfotoId: "vb-f1",
    documenten: [],
    garantie: { mosvrijJaren: 2, coatingJaren: 10 },
    werken: [
      { id: "vb-w1", naam: "Dakreiniging", status: "gepland", datum: start },
      { id: "vb-w2", naam: "Dakcoating", status: "gepland", datum: dag(8) },
    ],
    paspoort: { daktype: "Betonpannen", kleur: "Antraciet", zonnepanelen: false },
    log: [{ datum: nu, tekst: "Je dossier is aangemaakt." }],
    aangemaakt: nu,
    bijgewerkt: nu,
  };
}
