"use client";

import { useId, useState, type FocusEvent, type FormEvent } from "react";
import { controleerTelefoon } from "@/lib/telefoon";

/**
 * Telefooncontrole voor een invoerveld.
 *
 * - Tijdens het typen geen gezeur; bij het verlaten van het veld controleren
 *   we het nummer en zetten we het netjes (0470 12 34 56).
 * - Is het fout, dan verschijnt de uitleg onder het veld en blokkeert de
 *   browser het versturen (setCustomValidity). Zodra het klopt, verdwijnt de
 *   melding meteen.
 *
 * `opZet` is voor gecontroleerde velden (value uit state); zonder `opZet`
 * passen we de waarde van het veld zelf aan. `donker` voor een donkere achtergrond.
 */
export function useTelefoonCheck(opZet?: (v: string) => void, verplicht = true, donker = false) {
  const id = useId();
  const [fout, setFout] = useState<string | null>(null);

  function controleer(el: HTMLInputElement, toon: boolean) {
    const v = el.value;
    if (!v.trim() && !verplicht) { el.setCustomValidity(""); setFout(null); return true; }
    const r = controleerTelefoon(v);
    if (r.ok) {
      el.setCustomValidity("");
      setFout(null);
      if (toon && r.nummer !== v) { if (opZet) opZet(r.nummer); else el.value = r.nummer; }
      return true;
    }
    // Een leeg verplicht veld laat de browser zelf melden.
    el.setCustomValidity(v.trim() ? r.fout : "");
    if (toon && v.trim()) setFout(r.fout);
    return false;
  }

  return {
    fout,
    /** Zet op het <input>-veld. Combineer met een eigen onBlur via `blur`. */
    veld: {
      "aria-invalid": fout ? true : undefined,
      "aria-describedby": fout ? id : undefined,
      onInput: (e: FormEvent<HTMLInputElement>) => {
        const el = e.currentTarget;
        const goed = controleer(el, false);
        // Staat er al een melding, dan houden we die live bij tijdens het verbeteren.
        if (!goed && fout && el.value.trim()) { const r = controleerTelefoon(el.value); if (!r.ok) setFout(r.fout); }
      },
    },
    blur: (e: FocusEvent<HTMLInputElement>) => controleer(e.currentTarget, true),
    /** Voor eigen controle bij versturen (velden in een noValidate-formulier). */
    nakijken: (v: string) => {
      if (!v.trim() && !verplicht) return true;
      const r = controleerTelefoon(v);
      setFout(r.ok ? null : r.fout);
      if (r.ok && r.nummer !== v && opZet) opZet(r.nummer);
      return r.ok;
    },
    melding: fout ? (
      <p id={id} role="alert" style={{ margin: "6px 0 0", fontSize: "12.5px", lineHeight: 1.4, color: donker ? "#FF9C8F" : "#B42318", fontFamily: "var(--font-inter), system-ui, sans-serif", fontWeight: 500 }}>
        {fout}
      </p>
    ) : null,
  };
}
