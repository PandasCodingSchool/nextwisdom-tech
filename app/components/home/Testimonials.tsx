"use client";

import { useRef } from "react";
import { testimonials } from "../../lib/site-data";

/** Horizontally scrolling, snap-aligned testimonial cards with previous/next buttons. */
export default function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: number) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.firstElementChild;
    const step = card ? card.getBoundingClientRect().width + 12 : 400;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({ left: dir * step, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <section aria-labelledby="quote-h" className="nw-wrap nw-section">
      <div
        data-reveal
        className="nw-inset"
        style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 24 }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 760 }}>
          <span className="nw-eyebrow">04 — Testimonials</span>
          <h2 id="quote-h" className="nw-h2">
            In our partners’ words
          </h2>
          <p className="nw-lead">Foundations and NGOs we have built software with.</p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button
            type="button"
            onClick={() => scroll(-1)}
            aria-label="Previous testimonial"
            className="nw-arrow-btn nw-arrow-prev"
            style={{ border: "1px solid var(--line-2)", background: "var(--panel)" }}
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => scroll(1)}
            aria-label="Next testimonial"
            className="nw-arrow-btn nw-arrow-next"
            style={{ border: 0, background: "var(--ink)", color: "var(--bg)" }}
          >
            →
          </button>
        </div>
      </div>
      <div ref={trackRef} className="nw-track">
        {testimonials.map((q) => (
          <figure
            key={q.name}
            style={{
              margin: 0,
              flex: "0 0 min(88%,560px)",
              scrollSnapAlign: "start",
              borderRadius: 26,
              background: q.bg,
              padding: "clamp(24px,3vw,40px)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 36,
              minHeight: 380,
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <span role="img" aria-label="5 out of 5 stars" style={{ color: q.c, letterSpacing: 3, fontSize: 16 }}>
                ★★★★★
              </span>
              <blockquote
                style={{
                  margin: 0,
                  fontSize: "clamp(19px,1.6vw,23px)",
                  lineHeight: 1.45,
                  fontWeight: 500,
                  letterSpacing: "-0.01em",
                  textWrap: "pretty",
                }}
              >
                “{q.text}”
              </blockquote>
            </div>
            <figcaption style={{ display: "flex", gap: 14, alignItems: "center" }}>
              <span
                aria-hidden="true"
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 14,
                  background: q.c,
                  color: "var(--bg)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 800,
                  fontSize: 15,
                }}
              >
                {q.initials}
              </span>
              <span style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <strong style={{ fontSize: 16 }}>{q.name}</strong>
                <span style={{ fontSize: 14, color: "var(--ink-2)" }}>{q.role}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
