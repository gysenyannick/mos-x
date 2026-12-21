"use client";

import { useState } from "react";

export default function FeedbackFormulier({ sterren }: { sterren: number }) {
  const [status, setStatus] = useState<"" | "bezig" | "ok" | "fout">("");

  async function verstuur(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("bezig");
    const fd = new FormData(e.currentTarget);
    fd.set("sterren", String(sterren));
    fd.set("pagina", "/review");
    try {
      const r = await fetch("/api/feedback", { method: "POST", body: fd });
      setStatus(r.ok ? "ok" : "fout");
    } catch {
      setStatus("fout");
    }
  }

  if (status === "ok") return <p className="rv-ok">Bedankt, we hebben je bericht ontvangen.</p>;

  return (
    <form className="rv-form" onSubmit={verstuur}>
      <div className="rv-veld">
        <label htmlFor="fb-bericht">Wat kon er beter?</label>
        <textarea id="fb-bericht" name="bericht" required minLength={3} maxLength={4000} />
      </div>
      <div className="rv-veld">
        <label htmlFor="fb-naam">Je naam <small>(optioneel)</small></label>
        <input id="fb-naam" name="naam" autoComplete="name" maxLength={120} />
      </div>
      <div className="rv-veld">
        <label htmlFor="fb-contact">Telefoon of e-mail <small>(optioneel)</small></label>
        <input id="fb-contact" name="contact" autoComplete="email" maxLength={200} />
      </div>
      <div className="rv-hp" aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off" /></div>
      {status === "fout" && <p className="rv-fout">Versturen lukte niet. Probeer opnieuw of stuur ons een WhatsApp.</p>}
      <button className="rv-knop" type="submit" disabled={status === "bezig"}>{status === "bezig" ? "Bezig met versturen…" : "Verstuur"}</button>
    </form>
  );
}
