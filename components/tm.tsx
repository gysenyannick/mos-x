/** Toont ™ kleiner en iets hoger dan de tekst ervoor. */
export function Tm({ t }: { t: string }) {
  const [voor, na] = t.split("™");
  if (na === undefined) return <>{t}</>;
  return <>{voor}<sup style={{ fontSize: "0.5em", fontWeight: 700, verticalAlign: "0", position: "relative", top: "-0.75em", marginLeft: "0.06em", marginRight: "0.1em", letterSpacing: 0 }}>™</sup>{na}</>;
}
