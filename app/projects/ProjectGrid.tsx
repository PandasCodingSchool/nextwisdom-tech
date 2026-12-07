"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import LogoMark from "../components/LogoMark";
import { DeviceMock } from "../components/ui";
import { categoryColor, projectCategories, projectCovers, projectKinds, projects, statusDot } from "../lib/site-data";

type Kind = (typeof projectKinds)[number];

export default function ProjectGrid() {
  const [cat, setCat] = useState("All");
  const [kind, setKind] = useState<Kind>("All types");
  const gridRef = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gridRef.current?.animate(
      [
        { opacity: 0, transform: "translateY(14px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 420, easing: "cubic-bezier(.2,.7,.1,1)" }
    );
  }, [cat, kind]);

  const shown = projects.filter(
    (p) => (cat === "All" || p.category === cat) && (kind === "All types" || p.kind === kind)
  );

  return (
    <>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 16, alignItems: "center" }}>
        <div role="group" aria-label="Filter by domain" style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {projectCategories.map((label) => {
            const on = label === cat;
            const count = label === "All" ? projects.length : projects.filter((p) => p.category === label).length;
            return (
              <button
                key={label}
                type="button"
                aria-pressed={on}
                onClick={() => setCat(label)}
                className="nw-pill-btn"
                style={{
                  border: `1px solid ${on ? "var(--ink)" : "var(--line)"}`,
                  background: on ? "var(--ink)" : "var(--panel)",
                  color: on ? "var(--bg)" : "var(--ink-2)",
                }}
              >
                {label}
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, opacity: 0.75 }}>{count}</span>
              </button>
            );
          })}
        </div>
        <label style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14, color: "var(--ink-2)" }}>
          Type
          <select
            value={kind}
            onChange={(e) => setKind(e.target.value as Kind)}
            style={{
              height: 44,
              borderRadius: 12,
              border: "1px solid var(--line-2)",
              background: "var(--panel)",
              color: "var(--ink)",
              padding: "0 12px",
              font: "inherit",
              fontSize: 15,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            {projectKinds.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </label>
      </div>
      <p aria-live="polite" style={{ margin: "18px 0 0", fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--ink-3)" }}>
        Showing {shown.length} of {projects.length} projects
      </p>

      {shown.length > 0 ? (
        <div
          ref={gridRef}
          style={{ marginTop: 20, display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(min(100%,400px),1fr))", gap: 12 }}
        >
          {shown.map((p) => (
            <article
              key={p.slug}
              className="nw-card nw-lift nw-lift-shadow"
              style={{ overflow: "hidden", display: "flex", flexDirection: "column" }}
            >
              <div
                style={{
                  aspectRatio: "16/10",
                  background: projectCovers[projects.indexOf(p) % 2],
                  display: "flex",
                  alignItems: "flex-end",
                  justifyContent: "center",
                  padding: "28px 28px 0",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    top: 16,
                    left: 16,
                    zIndex: 1,
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "6px 12px",
                    borderRadius: 999,
                    background: "rgba(10,14,19,.72)",
                    backdropFilter: "blur(8px)",
                    color: statusDot[p.status],
                    fontSize: 13,
                    fontWeight: 600,
                  }}
                >
                  <span aria-hidden="true" style={{ width: 8, height: 8, borderRadius: "50%", background: statusDot[p.status] }} />
                  {p.status}
                </span>
                <DeviceMock frame={p.frame} host={p.host} src={p.image} shot={`${p.name} website — screenshot`} />
              </div>
              <div style={{ padding: "24px 26px 26px", display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: categoryColor[p.category] }}>
                  {p.category} · {p.kind}
                </span>
                <h3 style={{ margin: 0, fontSize: "clamp(24px,2.1vw,30px)", fontWeight: 800, letterSpacing: "-0.035em" }}>{p.name}</h3>
                <p style={{ margin: 0, fontSize: 17, fontWeight: 600, letterSpacing: "-0.01em", lineHeight: 1.35 }}>{p.tagline}</p>
                <p style={{ margin: 0, fontSize: 15, lineHeight: 1.55, color: "var(--ink-2)" }}>{p.desc}</p>
                {p.stack.length > 0 && (
                <ul aria-label="Tech stack" style={{ listStyle: "none", margin: "4px 0 0", padding: 0, display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {p.stack.map((t) => (
                    <li
                      key={t}
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: 12,
                        padding: "5px 9px",
                        borderRadius: 8,
                        background: "var(--panel-2)",
                        color: "var(--ink-2)",
                      }}
                    >
                      {t}
                    </li>
                  ))}
                </ul>
                )}
                <div style={{ marginTop: "auto", paddingTop: 14, display: "flex", gap: 8 }}>
                  <Link
                    href={`/projects/${p.slug}`}
                    className="nw-btn nw-btn-sm nw-btn--ink"
                    style={{ flex: 1, justifyContent: "center", gap: 10 }}
                  >
                    View project <span aria-hidden="true">→</span>
                  </Link>
                  <a
                    href={p.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit the ${p.name} website (opens in a new tab)`}
                    className="nw-hover-ink"
                    style={{
                      width: 48,
                      height: 48,
                      flex: "none",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      border: "1px solid var(--line-2)",
                      borderRadius: 12,
                      fontFamily: "var(--font-mono)",
                      fontSize: 14,
                      fontWeight: 600,
                      transition: "border-color .2s",
                    }}
                  >
                    ↗
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div
          role="status"
          className="nw-pop"
          style={{
            marginTop: 20,
            border: "1px dashed var(--line-2)",
            borderRadius: 28,
            padding: "clamp(40px,6vw,88px) 24px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 16,
          }}
        >
          <LogoMark size={64} />
          <h3 style={{ margin: "8px 0 0", fontSize: 28, fontWeight: 800, letterSpacing: "-0.03em" }}>No projects match these filters</h3>
          <p style={{ margin: 0, maxWidth: "44ch", fontSize: 17, lineHeight: 1.5, color: "var(--ink-2)" }}>
            There&apos;s no {kind === "All types" ? "project" : kind.toLowerCase()} in{" "}
            {cat === "All" ? "any domain" : cat} yet. Try another domain or type, or tell us what you think we should
            build.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 10, marginTop: 8 }}>
            <button
              type="button"
              onClick={() => {
                setCat("All");
                setKind("All types");
              }}
              className="nw-btn nw-btn-sm nw-btn--ink"
            >
              Clear filters
            </button>
            <Link href="/contact" className="nw-btn nw-btn-sm nw-btn--outline">
              Suggest a project
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
