"use client";

import { useEffect, useRef, useState } from "react";
import { whySets } from "../../lib/site-data";

/** "Built properly. Built for people." — sticky heading with a values/capabilities switch, list on the right. */
export default function WhyTabs() {
  const [tab, setTab] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    listRef.current?.animate(
      [
        { opacity: 0, transform: "translateY(14px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 450, easing: "cubic-bezier(.2,.7,.1,1)" }
    );
  }, [tab]);

  const tone = tab ? { bg: "var(--cyan-t)", c: "var(--cyan)" } : { bg: "var(--violet-t)", c: "var(--violet)" };

  return (
    <div
      className="nw-inset"
      style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,380px),1fr))", gap: "40px clamp(24px,5vw,80px)" }}
    >
      <div className="nw-sticky" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <span className="nw-eyebrow">02 — Why Nextwisdom Tech</span>
        <h2 id="why-h" className="nw-h2">
          Built properly. Built for people.
        </h2>
        <p className="nw-lead" style={{ marginTop: 8, maxWidth: "48ch", lineHeight: 1.55 }}>
          We hold every project to enterprise engineering standards, and we judge the result by what it changes for the
          people who use it.
        </p>
        <div role="tablist" aria-label="Principles" className="nw-seg" style={{ marginTop: 20 }}>
          {whySets.map((s, i) => (
            <button
              key={s.label}
              type="button"
              role="tab"
              id={`why-tab-${i}`}
              aria-selected={i === tab}
              aria-controls="why-panel"
              onClick={() => setTab(i)}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div ref={listRef} id="why-panel" role="tabpanel" aria-labelledby={`why-tab-${tab}`} style={{ display: "flex", flexDirection: "column" }}>
          {whySets[tab].items.map((w, i) => (
            <div
              key={w.title}
              style={{ display: "grid", gridTemplateColumns: "72px minmax(0,1fr)", gap: 20, padding: "28px 0", borderTop: "1px solid var(--line)" }}
            >
              <span
                aria-hidden="true"
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 16,
                  background: tone.bg,
                  color: tone.c,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "var(--font-mono)",
                  fontWeight: 600,
                  fontSize: 15,
                }}
              >
                0{i + 1}
              </span>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <h3 style={{ margin: 0, fontSize: 24, fontWeight: 700, letterSpacing: "-0.025em" }}>{w.title}</h3>
                <p className="nw-body" style={{ maxWidth: "52ch" }}>
                  {w.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
        <blockquote
          data-reveal
          style={{
            margin: "16px 0 0",
            padding: "clamp(24px,3vw,36px)",
            borderRadius: 24,
            background: "var(--cyan-t)",
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          <span className="nw-label" style={{ color: "var(--cyan)" }}>
            Our Partnership Promise
          </span>
          <p
            style={{
              margin: 0,
              fontSize: "clamp(20px,1.9vw,26px)",
              lineHeight: 1.35,
              fontWeight: 500,
              letterSpacing: "-0.015em",
              textWrap: "pretty",
            }}
          >
            You get a team that treats your product as its own: invested in your results, and in the impact we can create
            together.
          </p>
        </blockquote>
      </div>
    </div>
  );
}
