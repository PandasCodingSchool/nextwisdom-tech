"use client";

import { useEffect, useRef, useState } from "react";
import TechLogo from "../components/TechLogo";
import { techCategories } from "../lib/site-data";

export default function StackTabs() {
  const [tab, setTab] = useState(0);
  const panelRef = useRef<HTMLUListElement>(null);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    panelRef.current?.animate(
      [
        { opacity: 0, transform: "translateY(10px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 380, easing: "cubic-bezier(.2,.7,.1,1)" }
    );
  }, [tab]);

  const current = techCategories[tab];

  return (
    <div
      data-reveal
      className="nw-card nw-mt"
      style={{ padding: "clamp(14px,2vw,24px)", display: "flex", flexDirection: "column", gap: 20 }}
    >
      <div role="tablist" aria-label="Stack categories" className="nw-seg" style={{ borderRadius: 16 }}>
        {techCategories.map((c, i) => (
          <button
            key={c.label}
            type="button"
            role="tab"
            id={`stack-tab-${i}`}
            aria-selected={i === tab}
            aria-controls="stack-panel"
            onClick={() => setTab(i)}
            style={{ borderRadius: 12, padding: "0 16px" }}
          >
            {c.label}
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--ink-3)" }}>{c.techs.length}</span>
          </button>
        ))}
      </div>
      <ul
        ref={panelRef}
        id="stack-panel"
        role="tabpanel"
        aria-labelledby={`stack-tab-${tab}`}
        style={{
          listStyle: "none",
          margin: 0,
          padding: 0,
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill,minmax(min(100%,200px),1fr))",
          gap: 10,
        }}
      >
        {current.techs.map((name) => (
          <li key={name} className="nw-tech">
            <TechLogo name={name} size={24} />
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
}
