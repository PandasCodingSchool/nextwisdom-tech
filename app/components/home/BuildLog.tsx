"use client";

import { useEffect, useState } from "react";
import { buildLog } from "../../lib/site-data";

/** Dark "deployed to production" card beside the hero; the log rotates every 2.4s. */
export default function BuildLog() {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setOffset((o) => o + 1), 2400);
    return () => clearInterval(id);
  }, []);

  const lines = buildLog.map((_, k) => buildLog[(offset + k) % buildLog.length]);

  return (
    <div
      className="nw-deep nw-rise"
      style={{
        flex: 1,
        borderRadius: 28,
        padding: 24,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        gap: 14,
        minHeight: 220,
        animationDelay: ".2s",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
        <span style={{ display: "flex", alignItems: "center", gap: 10, fontWeight: 600, fontSize: 15 }}>
          <span
            aria-hidden="true"
            style={{ width: 10, height: 10, borderRadius: "50%", background: "#22d3ee", animation: "nw-pulse 2s infinite" }}
          />
          Deployed to production
        </span>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "#4ade80" }}>All checks passed</span>
      </div>
      <ol
        aria-label="Build log"
        className="nw-log"
        style={{
          listStyle: "none",
          margin: 0,
          padding: "14px 0 0",
          borderTop: "1px solid rgba(255,255,255,.12)",
          display: "flex",
          flexDirection: "column",
          gap: 8,
          fontFamily: "var(--font-mono)",
          fontSize: 13,
          color: "var(--deep-2)",
        }}
      >
        {lines.map((g, i) => (
          <li key={`${offset}-${i}`} style={{ display: "flex", gap: 10, animation: "nw-line .4s both" }}>
            <span style={{ color: g.c }}>{g.k}</span>
            <span>{g.t}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
