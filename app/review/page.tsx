import type { Metadata } from "next";
import PageLayout from "@/components/page-layout";
import { REVIEW_CSS } from "./review-css";
import Sterren from "./sterren";

export const metadata: Metadata = {
  title: "Laat een review achter",
  robots: { index: false, follow: false },
};

export default function ReviewPagina() {
  return (
    <PageLayout>
      <style>{REVIEW_CSS}</style>
      <section className="rv">
        <div className="rv-in">
          <p className="rv-oog">Jouw ervaring</p>
          <h1>Hoe tevreden ben je over MOS&#8209;X?</h1>
          <p className="rv-sub">Klik op het aantal sterren dat je ons&nbsp;geeft.</p>
          <div className="rv-kaart"><Sterren /></div>
        </div>
      </section>
    </PageLayout>
  );
}
