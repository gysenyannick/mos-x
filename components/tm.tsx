import { Fragment } from "react";

/** Toont elk ™ kleiner en iets hoger dan de tekst ervoor. */
export function Tm({ t }: { t: string }) {
  const delen = t.split("™");
  if (delen.length === 1) return <>{t}</>;
  return (
    <>
      {delen.map((d, i) => (
        <Fragment key={i}>
          {d}
          {i < delen.length - 1 && <sup style={{ fontSize: "0.5em", fontWeight: 700, verticalAlign: "0", position: "relative", top: "-0.75em", marginLeft: "0.06em", marginRight: "0.1em", letterSpacing: 0 }}>™</sup>}
        </Fragment>
      ))}
    </>
  );
}
