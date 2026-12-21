"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { GOOGLE_WRITE_REVIEW_URL } from "@/lib/google-review";

const LABELS = ["Slecht", "Niet goed", "Gaat wel", "Goed", "Uitstekend"];

function Ster() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9z" />
    </svg>
  );
}

/** 4 of 5 sterren gaan naar Google, 1 tot 3 naar het feedbackformulier. */
export default function Sterren() {
  const router = useRouter();
  const [hover, setHover] = useState(0);
  const [gekozen, setGekozen] = useState(0);
  const actief = hover || gekozen;

  function kies(n: number) {
    setGekozen(n);
    if (n >= 4) window.location.assign(GOOGLE_WRITE_REVIEW_URL);
    else router.push(`/review/feedback?sterren=${n}`);
  }

  return (
    <>
      <div className="rv-sterren" onMouseLeave={() => setHover(0)}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            className={`rv-ster${n <= actief ? " aan" : ""}`}
            aria-label={`${n} ${n === 1 ? "ster" : "sterren"}: ${LABELS[n - 1]}`}
            onMouseEnter={() => setHover(n)}
            onFocus={() => setHover(n)}
            onBlur={() => setHover(0)}
            onClick={() => kies(n)}
          >
            <Ster />
          </button>
        ))}
      </div>
      <p className="rv-label" aria-live="polite">{actief ? LABELS[actief - 1] : "\u00a0"}</p>
    </>
  );
}
