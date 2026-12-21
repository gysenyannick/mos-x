import { NextRequest, NextResponse } from "next/server";
import { FROM_INTERN, esc, sendMail } from "@/lib/mail";

export const runtime = "nodejs";

/** Feedback op de website: gaat enkel als mail naar MOS-X, niet naar het CRM. */
export async function POST(req: NextRequest) {
  try {
    const data = await req.formData();
    const bericht = String(data.get("bericht") ?? "").trim().slice(0, 4000);
    const email = String(data.get("email") ?? "").trim().slice(0, 200);
    const pagina = String(data.get("pagina") ?? "").trim().slice(0, 300);
    // Alleen ingevuld via de reviewpagina (1 tot 3 sterren)
    const naam = String(data.get("naam") ?? "").trim().slice(0, 120);
    const contact = String(data.get("contact") ?? "").trim().slice(0, 200);
    const n = Number(data.get("sterren"));
    const sterren = n >= 1 && n <= 5 ? Math.round(n) : 0;
    const replyTo = email || (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact) ? contact : "");
    // Honeypot tegen spambots
    if (String(data.get("website") ?? "")) return NextResponse.json({ ok: true });
    if (bericht.length < 3) return NextResponse.json({ ok: false, error: "leeg" }, { status: 400 });

    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_EMAIL ?? "info@mos-x.be";
    if (!apiKey) {
      console.warn("RESEND_API_KEY not set — feedback not sent");
      return NextResponse.json({ ok: true, warn: "no_api_key" });
    }

    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #1A1A1A;">
        <div style="padding: 20px 28px; border-bottom: 3px solid #9BCB6C;">
          <p style="margin: 0; font-size: 11px; font-weight: 700; color: #9BCB6C; text-transform: uppercase; letter-spacing: 0.1em;">${sterren ? `Klantfeedback · ${sterren} van 5 sterren` : "Feedback op de website"}</p>
        </div>
        <div style="padding: 24px 28px;">
          <p style="margin: 0 0 16px; font-size: 16px; line-height: 1.6; white-space: pre-wrap;">${esc(bericht)}</p>
          ${sterren
            ? `<p style="margin: 0; font-size: 13px; color: #545454;">Naam: ${esc(naam || "niet opgegeven")}<br />Telefoon of e-mail: ${esc(contact || "niet opgegeven")}</p>`
            : `<p style="margin: 0; font-size: 13px; color: #545454;">Pagina: ${esc(pagina || "onbekend")}<br />E-mail: ${esc(email || "niet opgegeven")}</p>`}
        </div>
      </div>`;

    const r = await sendMail(apiKey, {
      from: FROM_INTERN,
      to: [toEmail],
      reply_to: replyTo || undefined,
      subject: sterren
        ? `⭐ ${sterren}/5 klantfeedback${naam ? ` | ${naam}` : ""}`
        : `💬 Feedback op de website${pagina ? ` | ${pagina}` : ""}`,
      html,
    });
    return NextResponse.json({ ok: r.ok }, { status: r.ok ? 200 : 502 });
  } catch (e) {
    console.error("feedback", e);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
