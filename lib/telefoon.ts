/**
 * Controle van telefoonnummers in alle formulieren (client én server).
 *
 * Doel: geen misverstanden meer door een vergeten of extra cijfer. We kennen
 * de lengte van Belgische nummers precies:
 *   - gsm (045x–049x): 10 cijfers  → 0470 12 34 56
 *   - vast (02, 03, 011, 016, ...): 9 cijfers → 03 123 45 67 / 011 12 34 56
 * Buitenlandse nummers (met + of 00 ervoor) laten we door als de lengte
 * plausibel is. Een geldig nummer krijgt een vaste, leesbare schrijfwijze.
 */

export type TelefoonUitkomst = { ok: true; nummer: string } | { ok: false; fout: string };

const GSM_VOORBEELD = "bv.\u00a00470\u00a012\u00a034\u00a056";
const VAST_VOORBEELD = "bv.\u00a003\u00a0123\u00a045\u00a067";

function ontbreekt(n: number): string {
  return n === 1 ? "Er ontbreekt een cijfer" : `Er ontbreken ${n} cijfers`;
}
function teVeel(n: number): string {
  return n === 1 ? "Er staat een cijfer te veel" : `Er staan ${n} cijfers te veel`;
}

/** Eénsgetallige zones (02 Brussel, 03 Antwerpen, 04 Luik, 09 Gent); de rest is tweecijferig. */
function formatVast(nat: string): string {
  // nat = 8 cijfers zonder de 0
  if (["2", "3", "9"].includes(nat[0]) || (nat[0] === "4" && !/[5-9]/.test(nat[1]))) {
    return `0${nat[0]} ${nat.slice(1, 4)} ${nat.slice(4, 6)} ${nat.slice(6, 8)}`;
  }
  return `0${nat.slice(0, 2)} ${nat.slice(2, 4)} ${nat.slice(4, 6)} ${nat.slice(6, 8)}`;
}

function nepnummer(nat: string): boolean {
  // 0470 00 00 00, 0499 99 99 99, ...: zes keer hetzelfde cijfer achteraan
  return /^(\d)\1+$/.test(nat.slice(-6));
}

function belgisch(nat: string): TelefoonUitkomst {
  if (!nat) return { ok: false, fout: `Vul je telefoonnummer in, ${GSM_VOORBEELD}.` };
  if (nat[0] === "4" && /[5-9]/.test(nat[1] ?? "5")) {
    // gsm: 9 cijfers na de 0
    if (nat.length < 9) return { ok: false, fout: `${ontbreekt(9 - nat.length)}. Een gsm-nummer heeft 10 cijfers, ${GSM_VOORBEELD}.` };
    if (nat.length > 9) return { ok: false, fout: `${teVeel(nat.length - 9)}. Een gsm-nummer heeft 10 cijfers, ${GSM_VOORBEELD}.` };
    if (nepnummer(nat)) return { ok: false, fout: "Dit lijkt geen echt nummer. Kijk het even na." };
    return { ok: true, nummer: `0${nat.slice(0, 3)} ${nat.slice(3, 5)} ${nat.slice(5, 7)} ${nat.slice(7, 9)}` };
  }
  // vast nummer: 8 cijfers na de 0
  if (nat.length < 8) return { ok: false, fout: `${ontbreekt(8 - nat.length)}. Een vast nummer heeft 9 cijfers, ${VAST_VOORBEELD}.` };
  if (nat.length > 8) return { ok: false, fout: `${teVeel(nat.length - 8)}. Een vast nummer heeft 9 cijfers, ${VAST_VOORBEELD}.` };
  if (nepnummer(nat)) return { ok: false, fout: "Dit lijkt geen echt nummer. Kijk het even na." };
  return { ok: true, nummer: formatVast(nat) };
}

export function controleerTelefoon(invoer: string): TelefoonUitkomst {
  const ruw = (invoer ?? "").trim();
  if (!ruw) return { ok: false, fout: `Vul je telefoonnummer in, ${GSM_VOORBEELD}.` };
  if (/[^\d\s+()./\-]/.test(ruw)) return { ok: false, fout: "Een telefoonnummer bestaat alleen uit cijfers." };

  const internationaal = ruw.startsWith("+") || /^00/.test(ruw.replace(/\D/g, ""));
  let d = ruw.replace(/\D/g, "");
  if (internationaal && d.startsWith("00")) d = d.slice(2);

  if (internationaal || (d.startsWith("32") && d.length >= 10)) {
    if (!d.startsWith("32")) {
      // Buitenlands nummer: landcode + 6 tot 13 cijfers
      if (d.length < 8 || d.length > 15) return { ok: false, fout: "Dit buitenlandse nummer klopt niet. Kijk het even na." };
      if (d.startsWith("31") && d.length !== 11) return { ok: false, fout: "Een Nederlands nummer heeft na +31 nog 9 cijfers. Kijk het even na." };
      if (d.startsWith("33") && d.length !== 11) return { ok: false, fout: "Een Frans nummer heeft na +33 nog 9 cijfers. Kijk het even na." };
      const lc = /^(31|33|44|49)/.test(d) ? 2 : /^352/.test(d) ? 3 : 2;
      return { ok: true, nummer: `+${d.slice(0, lc)} ${d.slice(lc).replace(/^0/, "")}` };
    }
    d = d.slice(2).replace(/^0/, ""); // +32 (0)470 → 470
    return belgisch(d);
  }

  if (d.startsWith("0")) return belgisch(d.slice(1));
  // Nul vergeten (bv. 470123456): dat is geen misverstand, dus gewoon aanvullen.
  return belgisch(d);
}

/** Alleen de cijfers voor een wa.me-link (internationaal, zonder +). */
export function waCijfers(nummer: string): string {
  const r = controleerTelefoon(nummer);
  const n = r.ok ? r.nummer : nummer;
  if (n.startsWith("+")) return n.replace(/\D/g, "");
  return "32" + n.replace(/\D/g, "").replace(/^0/, "");
}

/**
 * Voor de API-routes: een geldig nummer krijgt de vaste schrijfwijze. Een
 * ongeldig nummer (kan enkel als iemand de controle in de browser omzeilt)
 * laten we ongewijzigd door, zodat er nooit een aanvraag verloren gaat.
 */
export function netNummer(invoer: string): string {
  const r = controleerTelefoon(invoer);
  return r.ok ? r.nummer : (invoer ?? "").trim();
}
