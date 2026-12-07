import Link from "next/link";
import LogoMark, { Wordmark } from "./components/LogoMark";
import BuildLog from "./components/home/BuildLog";
import ServicesShowcase from "./components/home/ServicesShowcase";
import Testimonials from "./components/home/Testimonials";
import WhyTabs from "./components/home/WhyTabs";
import { CtaBand, DeviceMock } from "./components/ui";
import { company, heroStats, marqueeStack, projectCovers, projects, testimonials } from "./lib/site-data";

const eyebrow = [
  { t: "Web & mobile", bg: "var(--panel-2)", c: "var(--ink-2)" },
  { t: "Cloud", bg: "var(--panel-2)", c: "var(--ink-2)" },
  { t: "AI / ML", bg: "var(--panel-2)", c: "var(--ink-2)" },
  { t: "Tech for good", bg: "var(--violet-t)", c: "var(--violet)" },
];
const ticks = ["Weekly progress reports", "Security built in", "Support after launch"];
const dots = ["#22d3ee", "#a78bfa", "#4ade80", "#fbbf24"];

export default function Home() {
  const marqueeRow = (hidden: boolean) =>
    marqueeStack.map((t, i) => (
      <span
        key={`${hidden ? "b" : "a"}${i}`}
        aria-hidden={hidden || undefined}
        style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "0 22px", fontSize: 15, fontWeight: 600, whiteSpace: "nowrap" }}
      >
        <span style={{ width: 7, height: 7, borderRadius: 2, background: dots[i % 4] }} />
        {t}
      </span>
    ));

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section aria-labelledby="hero-h" className="nw-wrap nw-top">
        <div className="nw-hero-grid">
          <div className="nw-hero-card nw-hero-main nw-rise">
            <div aria-hidden="true" className="nw-gridbg" />
            <div className="nw-relative" style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {eyebrow.map((e) => (
                <span key={e.t} className="nw-chip" style={{ background: e.bg, color: e.c }}>
                  {e.t}
                </span>
              ))}
            </div>
            <div className="nw-relative" style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              <h1 id="hero-h" className="nw-hero-h1">
                Software that grows <span style={{ color: "var(--cyan)" }}>businesses</span> and serves{" "}
                <span style={{ color: "var(--violet)" }}>communities</span>.
              </h1>
              <p className="nw-hero-lead" style={{ maxWidth: "52ch" }}>
                Nextwisdom Tech is a Bangalore software studio. We design, build and run web apps, mobile apps, cloud and
                AI systems for startups, SMBs and NGOs, and we build products of our own, like MoodFood and Panda Coding
                School.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                <Link href="/contact" className="nw-btn nw-btn--primary">
                  Start your project <span aria-hidden="true">→</span>
                </Link>
                <Link href="/projects" className="nw-btn nw-btn--outline">
                  See our work
                </Link>
              </div>
              <ul
                style={{
                  listStyle: "none",
                  margin: 0,
                  padding: 0,
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "8px 22px",
                  fontSize: 14,
                  color: "var(--ink-3)",
                }}
              >
                {ticks.map((t) => (
                  <li key={t} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span
                      aria-hidden="true"
                      style={{
                        width: 18,
                        height: 18,
                        borderRadius: 6,
                        background: "var(--cyan-t)",
                        color: "var(--cyan)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 11,
                        fontWeight: 800,
                      }}
                    >
                      ✓
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="nw-hero-side" style={{ display: "flex", flexDirection: "column", gap: "clamp(10px,1.2vw,16px)" }}>
            <div
              role="img"
              aria-label="Nextwisdom Tech logo"
              className="nw-card nw-rise"
              style={{
                borderRadius: 28,
                minHeight: "clamp(150px,14vw,210px)",
                padding: "24px 28px",
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "center",
                gap: 18,
                animationDelay: ".1s",
              }}
            >
              <LogoMark size={88} />
              <span style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <Wordmark size={28} />
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--ink-3)" }}>{company.tagline}</span>
              </span>
            </div>
            <BuildLog />
          </div>

          {heroStats.map((s) => (
            <div key={s.label} data-reveal className="nw-stat nw-hero-stat" style={{ background: s.bg }}>
              <span className="nw-stat-label">{s.label}</span>
              <span data-count className="nw-stat-num" style={{ color: s.c }}>
                {s.value}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Stack marquee ---------- */}
      <section aria-label="Technology stack" className="nw-wrap" style={{ marginTop: "clamp(14px,1.4vw,18px)" }}>
        <div className="nw-card" style={{ borderRadius: 22, display: "flex", alignItems: "stretch", overflow: "hidden" }}>
          <div
            style={{
              flex: "none",
              padding: "18px 22px",
              borderRight: "1px solid var(--line)",
              fontSize: 14,
              fontWeight: 600,
              display: "flex",
              alignItems: "center",
              maxWidth: "44%",
            }}
          >
            Our everyday stack
          </div>
          <div className="nw-marquee-mask">
            <div role="img" aria-label={marqueeStack.join(", ")} className="nw-marquee-track">
              {marqueeRow(false)}
              {marqueeRow(true)}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- 01 Services ---------- */}
      <section aria-labelledby="svc-h" className="nw-wrap nw-section">
        <div
          data-reveal
          className="nw-inset"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,420px),1fr))",
            gap: "20px 48px",
            alignItems: "end",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <span className="nw-eyebrow">01 — What we do</span>
            <h2 id="svc-h" className="nw-h2">
              Six services. One team from prototype to production.
            </h2>
          </div>
          <p className="nw-lead" style={{ maxWidth: "46ch", justifySelf: "end" }}>
            We scope it, build it, ship it and keep it running. You work directly with the engineers building your
            product.
          </p>
        </div>
        <ServicesShowcase />
      </section>

      {/* ---------- 02 Why ---------- */}
      <section aria-labelledby="why-h" className="nw-wrap nw-section">
        <WhyTabs />
      </section>

      {/* ---------- 03 Work ---------- */}
      <section aria-labelledby="work-h" className="nw-section" style={{ padding: "clamp(80px,9vw,136px) clamp(12px,2vw,24px) 0" }}>
        <div className="nw-band nw-deep" style={{ display: "flex", flexDirection: "column", gap: "clamp(40px,5vw,72px)" }}>
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              right: "-10%",
              top: "-40%",
              width: "60%",
              aspectRatio: 1,
              borderRadius: "50%",
              background: "radial-gradient(circle,rgba(167,139,250,.22),transparent 65%)",
            }}
          />
          <div
            data-reveal
            className="nw-relative"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,420px),1fr))",
              gap: "24px 48px",
              alignItems: "end",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <span className="nw-eyebrow" style={{ color: "#a78bfa" }}>
                03 — Our work
              </span>
              <h2 id="work-h" className="nw-h2-xl">
                Live, in use, and still growing
              </h2>
            </div>
            <p style={{ margin: 0, maxWidth: "42ch", fontSize: 19, lineHeight: 1.5, color: "var(--deep-2)", justifySelf: "end" }}>
              Websites for construction firms, clinics and local businesses, and products of our own. Here is a selection.
            </p>
          </div>

          <div
            data-reveal
            className="nw-relative"
            style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))", gap: 12 }}
          >
            <div
              style={{
                gridRow: "span 2",
                borderRadius: 24,
                background: "#a78bfa",
                color: "#140b2e",
                padding: "clamp(24px,3vw,36px)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 40,
                minHeight: 300,
              }}
            >
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 13, fontWeight: 600 }}>Projects delivered</span>
              <span
                data-count
                style={{ fontSize: "clamp(80px,11vw,168px)", fontWeight: 900, letterSpacing: "-0.06em", lineHeight: 0.85 }}
              >
                10+
              </span>
            </div>
            {[
              { label: "Years building", value: "2+", c: "#22d3ee" },
              { label: "In-house products", value: "2", c: "#eef3f5" },
            ].map((s) => (
              <div
                key={s.label}
                style={{
                  borderRadius: 24,
                  border: "1px solid rgba(255,255,255,.14)",
                  padding: "24px 28px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-end",
                  gap: 16,
                }}
              >
                <span style={{ fontSize: 16, color: "var(--deep-2)", maxWidth: "12ch" }}>{s.label}</span>
                <span
                  data-count
                  style={{ fontSize: "clamp(48px,5vw,76px)", fontWeight: 800, letterSpacing: "-0.05em", lineHeight: 1, color: s.c }}
                >
                  {s.value}
                </span>
              </div>
            ))}
          </div>

          <div
            className="nw-relative"
            style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,460px),1fr))", gap: 12 }}
          >
            {projects.filter((p) => p.image).map((w, i) => (
              <article
                key={w.slug}
                data-reveal
                className="nw-lift"
                style={{
                  borderRadius: 24,
                  background: "rgba(255,255,255,.04)",
                  border: "1px solid rgba(255,255,255,.12)",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div
                  style={{
                    aspectRatio: "16/10",
                    background: projectCovers[i % 2],
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "center",
                    padding: "28px 28px 0",
                    overflow: "hidden",
                  }}
                >
                  <DeviceMock frame={w.frame} host={w.host} src={w.image} shot={`${w.name} website — screenshot`} size="feature" />
                </div>
                <div style={{ padding: "24px 28px 28px", display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: i % 2 ? "#a78bfa" : "#22d3ee" }}>
                    {w.category} • {w.kind}
                  </span>
                  <h3 style={{ margin: 0, fontSize: "clamp(24px,2.2vw,32px)", fontWeight: 700, letterSpacing: "-0.03em" }}>{w.name}</h3>
                  <p style={{ margin: 0, fontSize: 16, lineHeight: 1.55, color: "var(--deep-2)", maxWidth: "56ch" }}>{w.tagline}.</p>
                  <Link
                    href={`/projects/${w.slug}`}
                    style={{ marginTop: "auto", paddingTop: 6, fontWeight: 700, fontSize: 15, color: "#eef3f5", display: "flex", gap: 8 }}
                  >
                    View project <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 04 Testimonials ---------- */}
      {testimonials.length > 0 && <Testimonials />}

      <CtaBand
        title="Have a problem worth solving?"
        text="Tell us what you are building and who it is for. We'll come back with questions, a rough scope and next steps."
        primary={{ href: "/contact", label: "Start your project" }}
        secondary={{ href: "/services", label: "Explore services" }}
      />
    </>
  );
}
