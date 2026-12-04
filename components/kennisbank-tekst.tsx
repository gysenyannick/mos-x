import Link from "next/link";
import { Tm } from "@/components/tm";
import { Fragment } from "react";

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

/** Tekst zonder link-opmaak, voor Google-gegevens en de zoekfunctie. */
export const kaal = (t: string) => t.replace(LINK, "$1");

/** Zet [tekst](/pad) in een kennisbankzin om naar een echte link. */
export default function KbTekst({ t }: { t: string }) {
  const delen: React.ReactNode[] = [];
  let laatste = 0;
  for (const m of t.matchAll(LINK)) {
    const [geheel, label, href] = m;
    if (m.index! > laatste) delen.push(<Tm t={t.slice(laatste, m.index)} />);
    const extern = href.startsWith("http");
    const bestand = href.endsWith(".pdf");
    delen.push(
      extern || bestand
        ? <a key={m.index} href={href} {...(extern ? { target: "_blank", rel: "noopener" } : { download: true })}><Tm t={label} /></a>
        : <Link key={m.index} href={href}><Tm t={label} /></Link>,
    );
    laatste = m.index! + geheel.length;
  }
  if (laatste < t.length) delen.push(<Tm t={t.slice(laatste)} />);
  return <>{delen.map((d, i) => <Fragment key={i}>{d}</Fragment>)}</>;
}
