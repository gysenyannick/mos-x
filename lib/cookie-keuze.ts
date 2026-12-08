/**
 * Cookiekeuze van de bezoeker, enkel lokaal in de browser bewaard.
 * "ja": inhoud van derden (Google Maps) mag meteen laden. "nee": pas na een klik.
 */
export type CookieKeuze = "ja" | "nee";

const SLEUTEL = "mosx-cookies";
export const COOKIE_EVENT = "mosx-cookies";
export const COOKIE_OPEN_EVENT = "mosx-cookies-open";

export function leesCookieKeuze(): CookieKeuze | null {
  try {
    const v = localStorage.getItem(SLEUTEL);
    return v === "ja" || v === "nee" ? v : null;
  } catch {
    return null;
  }
}

export function bewaarCookieKeuze(k: CookieKeuze): void {
  try {
    localStorage.setItem(SLEUTEL, k);
  } catch {
    // privévenster zonder opslag: de keuze geldt dan enkel voor deze pagina
  }
  window.dispatchEvent(new CustomEvent(COOKIE_EVENT, { detail: k }));
}

/** Opent de cookiemelding opnieuw, bijvoorbeeld vanuit de footer. */
export function openCookieMelding(): void {
  window.dispatchEvent(new Event(COOKIE_OPEN_EVENT));
}
