"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { services } from "../../lib/site-data";

const accent = (i: number) => ({ "--accent": i % 2 ? "var(--violet)" : "var(--cyan)" }) as CSSProperties;

/**
 * Desktop (≥1080px): six vertical panels, the active one expands on hover/focus.
 * Smaller screens: an accordion. Both share the same active index.
 */
export default function ServicesShowcase() {
  const [active, setActive] = useState(0);

  return (
    <>
      <div data-reveal role="list" className="nw-svc-wide nw-mt">
        {services.map((s, i) => {
          const on = i === active;
          return (
            <div
              key={s.id}
              role="listitem"
              tabIndex={0}
              data-on={on}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="nw-svc-panel"
              style={accent(i)}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
                <span className="nw-num-accent" style={{ fontFamily: "var(--font-mono)", fontSize: 13 }}>
                  0{i + 1}
                </span>
                <span aria-hidden="true" className="nw-svc-arrow">
                  ↗
                </span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 16, minWidth: 0 }}>
                <h3 className="nw-svc-title">{s.name}</h3>
                <div className="nw-svc-reveal" style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: "46ch" }}>
                  <p style={{ margin: 0, fontSize: 17, lineHeight: 1.5 }}>{s.short}</p>
                  <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {s.bullets.map((b) => (
                      <li key={b} className="nw-on-accent-tag">
                        {b}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/services#${s.id}`}
                    tabIndex={on ? 0 : -1}
                    style={{ fontWeight: 700, fontSize: 15, display: "flex", gap: 8, color: "inherit" }}
                  >
                    Learn more <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="nw-svc-narrow">
        {services.map((s, i) => {
          const on = i === active;
          return (
            <div key={s.id} data-on={on} className="nw-svc-acc" style={accent(i)}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-expanded={on}
                style={{
                  width: "100%",
                  minHeight: 64,
                  padding: "18px 20px",
                  background: "transparent",
                  border: 0,
                  color: "inherit",
                  cursor: "pointer",
                  display: "flex",
                  gap: 14,
                  alignItems: "center",
                  textAlign: "left",
                }}
              >
                <span className="nw-num-accent" style={{ fontFamily: "var(--font-mono)", fontSize: 13 }}>
                  0{i + 1}
                </span>
                <span style={{ flex: 1, fontSize: 21, fontWeight: 700, letterSpacing: "-0.02em" }}>{s.name}</span>
                <span aria-hidden="true">{on ? "−" : "+"}</span>
              </button>
              {on && (
                <div className="nw-pop" style={{ padding: "0 20px 22px", display: "flex", flexDirection: "column", gap: 14 }}>
                  <p style={{ margin: 0, fontSize: 16, lineHeight: 1.5 }}>{s.short}</p>
                  <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {s.bullets.map((b) => (
                      <li key={b} className="nw-on-accent-tag">
                        {b}
                      </li>
                    ))}
                  </ul>
                  <Link href={`/services#${s.id}`} style={{ fontWeight: 700, color: "inherit" }}>
                    Learn more →
                  </Link>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}
