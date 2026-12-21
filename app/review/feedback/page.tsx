import type { Metadata } from "next";
import PageLayout from "@/components/page-layout";
import { REVIEW_CSS } from "../review-css";
import FeedbackFormulier from "./formulier";

export const metadata: Metadata = {
  title: "Wat kon er beter?",
  robots: { index: false, follow: false },
};

export default async function FeedbackPagina({ searchParams }: { searchParams: Promise<{ sterren?: string }> }) {
  const n = Number((await searchParams).sterren);
  const sterren = n >= 1 && n <= 5 ? Math.round(n) : 0;
  return (
    <PageLayout>
      <style>{REVIEW_CSS}</style>
      <section className="rv">
        <div className="rv-in">
          <p className="rv-oog">Jouw ervaring</p>
          <h1>Wat kon er beter?</h1>
          <p className="rv-sub">Bedankt om eerlijk te zijn. Laat weten wat er niet goed ging, dan kunnen we het&nbsp;oplossen.</p>
          <div className="rv-kaart"><FeedbackFormulier sterren={sterren} /></div>
        </div>
      </section>
    </PageLayout>
  );
}
