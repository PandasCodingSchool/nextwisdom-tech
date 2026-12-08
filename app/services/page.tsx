import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Breadcrumb, CtaBand, SectionHead } from "../components/ui";
import { processSteps, services } from "../lib/site-data";
import StackTabs from "./StackTabs";

export const metadata: Metadata = {
  title: "Our Services | Nextwisdom Tech - Web, Mobile, AI & Cloud Solutions",
  description: "Explore Nextwisdom Tech services: custom web development, mobile app development, AI & machine learning, cloud solutions, e-commerce, and digital transformation in Jaipur, India.",
  keywords: ["web development Jaipur", "mobile app development India", "AI solutions", "cloud services", "e-commerce development", "digital transformation Rajasthan"],
  openGraph: {
    title: "Our Services | Nextwisdom Tech",
    description: "Comprehensive technology solutions — web, mobile, AI, cloud, e-commerce, and digital transformation to accelerate your business growth.",
    url: "https://nextwisdomtech.com/services",
    type: "website",
  },
  alternates: {
    canonical: "https://nextwisdomtech.com/services",
  },
};

const tone = (i: number) =>
  i % 2
    ? { t: "var(--violet-t)", c: "var(--violet)", dk: "#a78bfa" }
    : { t: "var(--cyan-t)", c: "var(--cyan)", dk: "#22d3ee" };

export default function ServicesPage() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section aria-labelledby="hero-h" className="nw-wrap nw-top">
        <div className="nw-row nw-gap">
          <div className="nw-hero-card nw-rise" style={{ flex: "2 1 620px", minWidth: 0, gap: 48, minHeight: "clamp(380px,38vw,520px)" }}>
            <div aria-hidden="true" className="nw-gridbg" />
            <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Services" }]} />
            <div className="nw-relative" style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              <h1 id="hero-h" className="nw-h1">
                Everything it takes to <span style={{ color: "var(--cyan)" }}>ship</span> software, and keep it running.
              </h1>
              <p className="nw-hero-lead" style={{ maxWidth: "54ch" }}>
                Six services, delivered by one team. Most projects combine two or three, so you never have to coordinate
                between agencies.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                <Link href="/contact" className="nw-btn nw-btn--primary">
                  Start your project <span aria-hidden="true">→</span>
                </Link>
                <a href="#process" className="nw-btn nw-btn--outline">
                  How we work
                </a>
              </div>
            </div>
          </div>
          <nav
            aria-label="Services on this page"
            className="nw-deep nw-rise-2 nw-toc"
            style={{ flex: "1 1 320px", minWidth: 0, borderRadius: 28, padding: "24px 16px 12px", display: "flex", flexDirection: "column" }}
          >
            <span style={{ padding: "0 10px 14px", fontFamily: "var(--font-mono)", fontSize: 12, color: "#9fb0bb" }}>On this page</span>
            {services.map((s, i) => (
              <a key={s.id} href={`#${s.id}`}>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: tone(i).dk }}>0{i + 1}</span>
                <span style={{ fontSize: 17, fontWeight: 600, letterSpacing: "-0.01em" }}>{s.name}</span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* ---------- Service detail cards ---------- */}
      <section aria-label="Services" className="nw-wrap nw-section-sm" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {services.map((s, i) => {
          const t = tone(i);
          return (
            <article
              key={s.id}
              id={s.id}
              data-reveal
              aria-labelledby={`${s.id}-h`}
              className="nw-card nw-row"
              style={{ scrollMarginTop: 100, padding: "clamp(24px,3.4vw,48px)", gap: "32px clamp(24px,4vw,64px)" }}
            >
              <div style={{ flex: "1 1 360px", minWidth: 0, display: "flex", flexDirection: "column", gap: 18 }}>
                <span
                  aria-hidden="true"
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 16,
                    background: t.t,
                    color: t.c,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "var(--font-mono)",
                    fontWeight: 600,
                  }}
                >
                  0{i + 1}
                </span>
                <h2 id={`${s.id}-h`} style={{ margin: 0, fontSize: "clamp(30px,3.4vw,48px)", fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.02 }}>
                  {s.name}
                </h2>
                <p className="nw-lead" style={{ lineHeight: 1.55, maxWidth: "46ch", textWrap: "pretty" }}>
                  {s.desc}
                </p>
                <Link
                  href="/contact"
                  className="nw-link-arrow"
                  style={{ marginTop: "auto", paddingTop: 8, alignSelf: "flex-start", color: t.c }}
                >
                  Discuss a project <span aria-hidden="true">→</span>
                </Link>
              </div>
              <div style={{ flex: "1.2 1 420px", minWidth: 0, display: "flex", flexDirection: "column", gap: 14 }}>
                <ul
                  style={{
                    listStyle: "none",
                    margin: 0,
                    padding: 0,
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,140px),1fr))",
                    gap: 10,
                  }}
                >
                  {s.bullets.map((b) => (
                    <li
                      key={b}
                      style={{
                        borderRadius: 18,
                        background: t.t,
                        padding: "clamp(16px,2vw,20px)",
                        minHeight: 96,
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        gap: 16,
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          width: 26,
                          height: 26,
                          borderRadius: 8,
                          background: t.c,
                          color: "var(--on-cyan)",
                          fontSize: 13,
                          fontWeight: 800,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        ✓
                      </span>
                      <span style={{ fontSize: 17, fontWeight: 600, letterSpacing: "-0.01em" }}>{b}</span>
                    </li>
                  ))}
                </ul>
                <p style={{ margin: 0, fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--ink-3)" }}>Typical stack · {s.stack}</p>
              </div>
            </article>
          );
        })}
      </section>

      {/* ---------- Process ---------- */}
      <section
        id="process"
        aria-labelledby="proc-h"
        style={{ scrollMarginTop: 90, padding: "clamp(80px,9vw,136px) clamp(12px,2vw,24px) 0" }}
      >
        <div className="nw-band nw-deep" style={{ display: "flex", flexDirection: "column", gap: "clamp(40px,5vw,64px)" }}>
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "-10%",
              bottom: "-50%",
              width: "50%",
              aspectRatio: 1,
              borderRadius: "50%",
              background: "radial-gradient(circle,rgba(34,211,238,.16),transparent 65%)",
            }}
          />
          <div
            data-reveal
            className="nw-relative"
            style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,420px),1fr))", gap: "24px 48px", alignItems: "end" }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <span className="nw-eyebrow" style={{ color: "#22d3ee" }}>
                How we work
              </span>
              <h2 id="proc-h" className="nw-h2-xl" style={{ fontSize: "clamp(40px,5.2vw,80px)" }}>
                Four stages, no surprises
              </h2>
            </div>
            <p style={{ margin: 0, maxWidth: "42ch", fontSize: 19, lineHeight: 1.5, color: "var(--deep-2)", justifySelf: "end" }}>
              Every project follows the same four stages, with a demo and a written update at each step.
            </p>
          </div>
          <ol
            data-reveal
            className="nw-relative"
            style={{
              listStyle: "none",
              margin: 0,
              padding: 0,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,240px),1fr))",
              gap: 12,
            }}
          >
            {processSteps.map((p, i) => (
              <li key={p.title} className="nw-step" style={{ "--step": p.c } as CSSProperties}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span aria-hidden="true" style={{ width: 12, height: 12, borderRadius: "50%", background: p.c }} />
                  <span aria-hidden="true" style={{ flex: 1, height: 1, background: "rgba(255,255,255,.16)" }} />
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: p.c }}>Step 0{i + 1}</span>
                </div>
                <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: 10 }}>
                  <h3 style={{ margin: 0, fontSize: 30, fontWeight: 700, letterSpacing: "-0.035em" }}>{p.title}</h3>
                  <p style={{ margin: 0, fontSize: 16, lineHeight: 1.55, color: "var(--deep-2)" }}>{p.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Stack ---------- */}
      <section aria-labelledby="stack-h" className="nw-wrap nw-section">
        <SectionHead
          id="stack-h"
          eyebrow="Our stack"
          title="Technologies we use"
          aside="A modern, battle-tested stack across every layer. We pick per project, not per habit."
        />
        <StackTabs />
      </section>

      <CtaBand
        title="Ready to start your project?"
        text="Tell us what you need. We'll suggest the right mix of services and a realistic first milestone."
        primary={{ href: "/contact", label: "Get started" }}
        secondary={{ href: "/about", label: "Learn more about us" }}
      />
    </>
  );
}
