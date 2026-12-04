import type { Metadata } from "next";
import { Breadcrumb, CtaBand, SectionHead } from "../components/ui";
import { aboutStats, coreValues, founder, goals, teams, tint } from "../lib/site-data";

export const metadata: Metadata = {
  title: 'About Us | Nextwisdom Tech - Our Story, Mission & Vision',
  description: 'Learn about Nextwisdom Tech — our story, mission to bridge the digital divide, vision for inclusive technology, and the expert team behind our innovative software solutions.',
  keywords: ['about Nextwisdom Tech', 'software company Bangalore', 'tech company India', 'digital transformation company', 'IT solutions Karnataka'],
  openGraph: {
    title: 'About Us | Nextwisdom Tech',
    description: 'Passionate technologists dedicated to creating innovative solutions that transform businesses and empower communities.',
    url: 'https://nextwisdomtech.com/about',
    type: 'website',
  },
  alternates: {
    canonical: 'https://nextwisdomtech.com/about',
  },
};

export default function AboutPage() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section aria-labelledby="hero-h" className="nw-wrap nw-top">
        <div className="nw-row nw-gap">
          <div className="nw-hero-card nw-rise" style={{ flex: "2 1 620px", minWidth: 0, gap: 48, minHeight: "clamp(380px,38vw,520px)" }}>
            <div aria-hidden="true" className="nw-gridbg" />
            <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "About" }]} />
            <div className="nw-relative" style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              <h1 id="hero-h" className="nw-h1">
                Engineers who care where the software <span style={{ color: "var(--violet)" }}>ends up</span>.
              </h1>
              <p className="nw-hero-lead" style={{ maxWidth: "56ch" }}>
                Nextwisdom Tech is a Bangalore software studio. We are a dependable development partner for businesses, and
                a technology partner for NGOs and public bodies trying to reach people that most software leaves out.
              </p>
            </div>
          </div>
          <div
            className="nw-deep nw-rise-2"
            style={{ flex: "1 1 320px", minWidth: 0, borderRadius: 28, padding: 16, display: "flex", flexDirection: "column", gap: 18 }}
          >
            {/* TODO: replace the placeholder with a 4:5 founder photo. */}
            <div
              className="nw-hatch-dark"
              style={{
                flex: 1,
                minHeight: 240,
                borderRadius: 20,
                backgroundColor: "#121820",
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  width: 104,
                  height: 104,
                  borderRadius: 30,
                  background: "#22d3ee",
                  color: "#04161b",
                  fontWeight: 800,
                  fontSize: 36,
                  letterSpacing: "-0.04em",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {founder.initials}
              </span>
            </div>
            <div style={{ padding: "0 8px 8px", display: "flex", flexDirection: "column", gap: 6 }}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "#a78bfa" }}>Founder profile</span>
              <strong style={{ fontSize: 24, letterSpacing: "-0.025em" }}>{founder.name}</strong>
              <span style={{ fontSize: 15, color: "var(--deep-2)" }}>{founder.role}</span>
            </div>
          </div>
        </div>
        <dl data-reveal className="nw-row nw-gap" style={{ margin: "clamp(10px,1.2vw,16px) 0 0" }}>
          {aboutStats.map((s) => (
            <div key={s.label} className="nw-stat" style={{ flex: "1 1 220px", background: s.bg }}>
              <dt className="nw-stat-label">{s.label}</dt>
              <dd data-count className="nw-stat-num" style={{ color: s.c }}>
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ---------- 01 Story ---------- */}
      <section aria-labelledby="story-h" className="nw-wrap nw-section">
        <div className="nw-row nw-inset" style={{ gap: "40px clamp(24px,5vw,80px)" }}>
          <div data-reveal className="nw-sticky" style={{ flex: "1 1 380px", display: "flex", flexDirection: "column", gap: 16 }}>
            <span className="nw-eyebrow">01 — Our story</span>
            <h2 id="story-h" className="nw-h2">
              From a small team to a trusted partner
            </h2>
          </div>
          <div style={{ flex: "1.2 1 420px", minWidth: 0, display: "flex", flexDirection: "column", gap: 24 }}>
            <p data-reveal className="nw-big-para">
              Nextwisdom Tech started with a simple aim: close the gap between what modern technology can do and what
              businesses actually need from it. A small team of developers has since grown into a studio that clients come
              back to, project after project.
            </p>
            <p data-reveal className="nw-lead" style={{ lineHeight: 1.6, textWrap: "pretty" }}>
              We still work from the same belief: technology should make work simpler, not more complicated. It keeps our
              software clear, our estimates honest, and our attention on the people who will use what we build.
            </p>
            <figure
              data-reveal
              style={{
                margin: "16px 0 0",
                padding: "clamp(24px,3vw,40px)",
                borderRadius: 28,
                background: "var(--cyan-t)",
                display: "flex",
                flexDirection: "column",
                gap: 24,
              }}
            >
              <blockquote
                style={{
                  margin: 0,
                  fontSize: "clamp(21px,2vw,28px)",
                  lineHeight: 1.35,
                  fontWeight: 600,
                  letterSpacing: "-0.02em",
                  textWrap: "pretty",
                }}
              >
                “Our mission is to build clean, performant, and purposeful software that solves real structural needs. We
                think long-term, prioritize software excellence, and empower community infrastructures.”
              </blockquote>
              <figcaption style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ display: "flex", gap: 14, alignItems: "center" }}>
                  <span
                    aria-hidden="true"
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 14,
                      background: "var(--cyan)",
                      color: "var(--on-cyan)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 800,
                    }}
                  >
                    {founder.initials}
                  </span>
                  <span style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    <strong style={{ fontSize: 16 }}>{founder.name}</strong>
                    <span style={{ fontSize: 14, color: "var(--ink-2)" }}>{founder.role}</span>
                  </span>
                </span>
                <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {founder.tags.map((t) => (
                    <li key={t} className="nw-tag" style={{ background: "var(--panel)", color: "var(--ink-2)" }}>
                      {t}
                    </li>
                  ))}
                </ul>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ---------- 02 Vision & mission ---------- */}
      <section aria-labelledby="vm-h" className="nw-wrap nw-section">
        <SectionHead id="vm-h" eyebrow="02 — Vision and mission" title="Why we exist" />
        <div className="nw-row nw-mt" style={{ gap: 12 }}>
          <article
            data-reveal
            style={{
              flex: "1 1 420px",
              minWidth: 0,
              borderRadius: 28,
              background: "var(--violet)",
              color: "var(--on-cyan)",
              padding: "clamp(28px,4vw,48px)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 56,
              minHeight: 400,
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                right: -60,
                top: -60,
                width: 220,
                height: 220,
                borderRadius: "50%",
                border: "2px solid currentColor",
                opacity: 0.2,
              }}
            />
            <h3 className="nw-label" style={{ fontSize: 13 }}>
              Our vision
            </h3>
            <p style={{ margin: 0, fontSize: "clamp(23px,2.3vw,32px)", lineHeight: 1.25, fontWeight: 600, letterSpacing: "-0.025em", textWrap: "pretty" }}>
              To harness the power of technology to create inclusive, sustainable, and transformative solutions that uplift
              communities, bridge digital divides, and improve lives across the globe.
            </p>
          </article>
          <article
            data-reveal
            className="nw-deep"
            style={{
              flex: "1 1 420px",
              minWidth: 0,
              borderRadius: 28,
              padding: "clamp(28px,4vw,48px)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 56,
              minHeight: 400,
            }}
          >
            <h3 className="nw-label" style={{ fontSize: 13, color: "#22d3ee" }}>
              Our mission
            </h3>
            <p style={{ margin: 0, fontSize: "clamp(19px,1.6vw,22px)", lineHeight: 1.5, textWrap: "pretty" }}>
              To develop and support socially-driven digital solutions that address real-world challenges in education,
              healthcare and employment. We collaborate with communities, empower individuals through knowledge and tools,
              and work toward a future where technology serves humanity at every level.
            </p>
          </article>
        </div>
      </section>

      {/* ---------- 03 Goals ---------- */}
      <section aria-labelledby="goals-h" className="nw-wrap nw-section">
        <SectionHead
          id="goals-h"
          eyebrow="03 — Where we're headed"
          title="Strategic goals"
          aside="Five commitments that shape what we build and who we build it with."
        />
        <ol className="nw-card nw-mt" style={{ listStyle: "none", padding: 0, overflow: "hidden", marginBottom: 0 }}>
          {goals.map((g, i) => {
            const t = tint(i);
            return (
              <li
                key={g.title}
                data-reveal
                className="nw-hover-row"
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "12px clamp(20px,3vw,48px)",
                  alignItems: "flex-start",
                  padding: "clamp(22px,2.6vw,32px) clamp(20px,3vw,40px)",
                  borderTop: i ? "1px solid var(--line)" : 0,
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    flex: "none",
                    width: 64,
                    height: 64,
                    borderRadius: 18,
                    background: t.bg,
                    color: t.c,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "var(--font-mono)",
                    fontWeight: 600,
                    fontSize: 18,
                  }}
                >
                  0{i + 1}
                </span>
                <h3
                  style={{
                    flex: "1 1 260px",
                    margin: 0,
                    paddingTop: 16,
                    fontSize: "clamp(21px,1.9vw,27px)",
                    fontWeight: 700,
                    letterSpacing: "-0.025em",
                    lineHeight: 1.15,
                  }}
                >
                  {g.title}
                </h3>
                <p className="nw-body" style={{ flex: "1.4 1 340px", paddingTop: 16 }}>
                  {g.desc}
                </p>
              </li>
            );
          })}
        </ol>
      </section>

      {/* ---------- 04 Values ---------- */}
      <section aria-labelledby="values-h" className="nw-wrap nw-section">
        <SectionHead
          id="values-h"
          eyebrow="04 — What guides us"
          title="Our core values"
          aside="The principles behind every design, codebase and partnership."
        />
        <div className="nw-row nw-mt" style={{ gap: 12 }}>
          {coreValues.map((v, i) => {
            const t = tint(i);
            return (
              <article
                key={v.title}
                data-reveal
                className="nw-lift"
                style={{
                  flex: "1 1 300px",
                  minWidth: 0,
                  borderRadius: 28,
                  background: t.bg,
                  padding: "clamp(24px,3vw,36px)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 64,
                  minHeight: 340,
                }}
              >
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: t.c }}>0{i + 1}</span>
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  <h3 style={{ margin: 0, fontSize: "clamp(32px,3vw,44px)", fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1, color: t.c }}>
                    {v.title}
                  </h3>
                  <p className="nw-body">{v.desc}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ---------- 05 Team ---------- */}
      <section aria-labelledby="team-h" className="nw-wrap nw-section">
        <SectionHead
          id="team-h"
          eyebrow="05 — The people"
          title="Meet our team"
          aside="Three teams, one way of working: small, senior and close to the client."
        />
        <div className="nw-mt" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,320px),1fr))", gap: 12 }}>
          {teams.map((t) => (
            <article key={t.title} data-reveal className="nw-card" style={{ padding: 12, display: "flex", flexDirection: "column", gap: 20 }}>
              {/* TODO: replace with team photos. */}
              <div
                className="nw-hatch"
                style={{
                  aspectRatio: "4/3",
                  borderRadius: 20,
                  backgroundColor: "var(--panel-2)",
                  display: "flex",
                  alignItems: "flex-end",
                  padding: 14,
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  color: "var(--ink-3)",
                }}
              >
                {t.slot}
              </div>
              <div style={{ padding: "0 12px 14px", display: "flex", flexDirection: "column", gap: 8 }}>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: t.c }}>{t.tag}</span>
                <h3 style={{ margin: 0, fontSize: 26, fontWeight: 700, letterSpacing: "-0.03em" }}>{t.title}</h3>
                <p style={{ margin: 0, fontSize: 16, lineHeight: 1.55, color: "var(--ink-2)" }}>{t.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaBand
        title="Let's build something meaningful together"
        text="Whether you're a business, NGO, or public body, we'd love to hear about the problem you're solving."
        primary={{ href: "/contact", label: "Get in touch" }}
        secondary={{ href: "/projects", label: "See our projects" }}
      />
    </>
  );
}
