import type { ReactNode } from "react";
import { Breadcrumb } from "./ui";

export type LegalSection = { title: string; body: ReactNode };

/** Shared layout for the Privacy Policy and Terms of Service pages. */
export default function LegalDoc({
  title,
  updated,
  intro,
  sections,
}: {
  title: string;
  updated: string;
  intro: ReactNode;
  sections: LegalSection[];
}) {
  return (
    <>
      <section aria-labelledby="hero-h" className="nw-wrap nw-top">
        <div className="nw-hero-card nw-rise" style={{ gap: 32, justifyContent: "flex-start" }}>
          <div aria-hidden="true" className="nw-gridbg" />
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: title }]} />
          <div className="nw-relative" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <h1 id="hero-h" className="nw-h1">
              {title}
            </h1>
            <p style={{ margin: 0, fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--ink-3)" }}>Last updated: {updated}</p>
            <div className="nw-hero-lead" style={{ maxWidth: "62ch" }}>
              {intro}
            </div>
          </div>
        </div>
      </section>

      <section aria-label={`${title} details`} className="nw-wrap nw-section-sm nw-last">
        <div className="nw-card" style={{ padding: "clamp(24px,4vw,56px)" }}>
          <nav aria-label="Contents" style={{ marginBottom: 40 }}>
            <h2 className="nw-label" style={{ color: "var(--ink-3)", marginBottom: 12 }}>
              Contents
            </h2>
            <ol style={{ margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 6, fontSize: 15 }}>
              {sections.map((s, i) => (
                <li key={s.title}>
                  <a href={`#s${i + 1}`} style={{ color: "var(--ink-2)" }}>
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          {sections.map((s, i) => (
            <section key={s.title} id={`s${i + 1}`} aria-labelledby={`s${i + 1}-h`} style={{ paddingTop: 32, borderTop: "1px solid var(--line)", marginTop: 32 }}>
              <h2 id={`s${i + 1}-h`} style={{ margin: "0 0 14px", fontSize: "clamp(21px,1.9vw,26px)", fontWeight: 700, letterSpacing: "-0.025em" }}>
                {i + 1}. {s.title}
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 12, fontSize: 16, lineHeight: 1.65, color: "var(--ink-2)", maxWidth: "75ch" }}>
                {s.body}
              </div>
            </section>
          ))}
        </div>
      </section>
    </>
  );
}
