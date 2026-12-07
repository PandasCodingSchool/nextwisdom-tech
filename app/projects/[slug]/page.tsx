import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import TechLogo from "../../components/TechLogo";
import { Breadcrumb, DeviceMock, Screenshot } from "../../components/ui";
import { categoryColor, categoryTint, projectCovers, projects, stackRole, statusTone, tint } from "../../lib/site-data";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  const url = `https://nextwisdomtech.com/projects/${p.slug}`;
  return {
    title: p.name,
    description: `${p.tagline}. ${p.desc}`,
    openGraph: { title: `${p.name} | Nextwisdom Tech`, description: p.tagline, url, type: "article" },
    alternates: { canonical: url },
  };
}

/**
 * Case-study template (design: CaseStudy v3). Projects with a `caseStudy` entry get the full story
 * (challenge, decisions, results); the others show an overview built from their catalog data.
 */
export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const index = projects.findIndex((x) => x.slug === slug);
  if (index === -1) notFound();
  const p = projects[index];
  const cs = p.caseStudy;
  const next = projects[(index + 1) % projects.length];
  const tone = statusTone[p.status];

  const partner = cs?.partner ?? p.client;
  const meta = [
    partner ? { k: "Client", v: partner } : { k: "Type", v: p.kind },
    { k: "Domain", v: p.category },
    { k: "Platform", v: cs?.platform ?? (p.frame === "phone" ? "Mobile app" : "Web app") },
    { k: "Status", v: p.status },
  ];

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section aria-labelledby="hero-h" className="nw-wrap nw-top">
        <div className="nw-hero-card nw-rise" style={{ gap: 40, justifyContent: "flex-start" }}>
          <div aria-hidden="true" className="nw-gridbg" />
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Projects", href: "/projects" }, { label: p.name }]} />
          <div
            className="nw-relative nw-row"
            style={{ gap: "32px clamp(24px,5vw,80px)", alignItems: "flex-end", justifyContent: "space-between" }}
          >
            <div style={{ flex: "1.4 1 520px", minWidth: 0, display: "flex", flexDirection: "column", gap: 20 }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                <span className="nw-chip" style={{ background: categoryTint[p.category], color: categoryColor[p.category] }}>
                  {p.category}
                </span>
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    fontSize: 13,
                    fontWeight: 600,
                    padding: "5px 12px",
                    borderRadius: 999,
                    background: tone.bg,
                    color: tone.c,
                  }}
                >
                  <span aria-hidden="true" style={{ width: 8, height: 8, borderRadius: "50%", background: tone.c }} />
                  {p.status}
                </span>
              </div>
              <h1 id="hero-h" style={{ margin: 0, fontWeight: 800, fontSize: "clamp(46px,7vw,108px)", lineHeight: 0.95, letterSpacing: "-0.055em" }}>
                {p.name}
              </h1>
              <p
                style={{
                  margin: 0,
                  fontSize: "clamp(20px,2vw,28px)",
                  fontWeight: 500,
                  lineHeight: 1.3,
                  letterSpacing: "-0.02em",
                  color: "var(--ink-2)",
                  maxWidth: "30ch",
                }}
              >
                {p.tagline}.
              </p>
            </div>
            <div style={{ flex: "1 1 320px", minWidth: 0, display: "flex", flexDirection: "column", gap: 12 }}>
              <dl
                style={{
                  margin: 0,
                  display: "grid",
                  gridTemplateColumns: "repeat(2,minmax(0,1fr))",
                  gap: 1,
                  background: "var(--line)",
                  border: "1px solid var(--line)",
                  borderRadius: 18,
                  overflow: "hidden",
                }}
              >
                {meta.map((m) => (
                  <div key={m.k} style={{ background: "var(--panel)", padding: "16px 18px", display: "flex", flexDirection: "column", gap: 6 }}>
                    <dt className="nw-label" style={{ fontSize: 11, fontWeight: 400, color: "var(--ink-3)" }}>
                      {m.k}
                    </dt>
                    <dd style={{ margin: 0, fontSize: 16, fontWeight: 600 }}>{m.v}</dd>
                  </div>
                ))}
              </dl>
              <div style={{ display: "flex", gap: 8 }}>
                <a
                  href={p.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nw-btn nw-btn--primary"
                  style={{ flex: 1, height: 52, justifyContent: "center", gap: 10, fontSize: 16 }}
                >
                  Visit website <span aria-hidden="true">↗</span>
                  <span className="nw-sr">(opens in a new tab)</span>
                </a>
                {p.githubUrl && (
                  <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="nw-btn nw-btn--outline" style={{ height: 52, padding: "0 18px", fontSize: 16 }}>
                    GitHub
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Screenshot stage */}
        <div
          className="nw-rise-2"
          style={{
            marginTop: "clamp(10px,1.2vw,16px)",
            borderRadius: 28,
            background: projectCovers[index % 2],
            padding: "clamp(24px,5vw,72px) clamp(16px,5vw,72px) 0",
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-end",
            position: "relative",
            overflow: "hidden",
            minHeight: p.frame === "phone" ? 460 : undefined,
          }}
        >
          {p.frame === "browser" ? (
            <>
              <div className="nw-browser" style={{ width: "min(100%,980px)", aspectRatio: "16/9.5", borderRadius: "16px 16px 0 0" }}>
                <div className="nw-browser-bar" style={{ height: 34, gap: 7, padding: "0 14px" }}>
                  <i />
                  <i />
                  <i />
                  <span style={{ marginLeft: 12, fontFamily: "var(--font-mono)", fontSize: 11, color: "#8d9aa4" }}>
                    {p.host}
                    {cs ? "/courses" : ""}
                  </span>
                </div>
                <Screenshot
                  src={p.image}
                  alt={`${p.name} website — home page`}
                  label={cs?.shot ?? `${p.name} — product screenshot · 1600×950`}
                  sizes="(min-width:1080px) 980px, 95vw"
                />
              </div>
              {cs && (
                <div
                  className="nw-phone"
                  style={{
                    position: "absolute",
                    right: "clamp(16px,6vw,96px)",
                    bottom: 0,
                    width: "clamp(110px,15vw,210px)",
                    aspectRatio: "9/17",
                    borderColor: "rgba(255,255,255,.18)",
                    boxShadow: "0 -20px 60px rgba(0,0,0,.4)",
                  }}
                >
                  <span className="nw-phone-notch" />
                  <div className="nw-shot nw-hatch-dark" style={{ borderRadius: "18px 18px 0 0", fontSize: 10 }}>
                    {cs.mobileShot}
                  </div>
                </div>
              )}
            </>
          ) : (
            <div style={{ width: "min(100%,640px)", height: 400, display: "flex", justifyContent: "center", alignItems: "flex-end" }}>
              <DeviceMock frame="phone" shot={`${p.name} — app screenshot`} size="feature" />
            </div>
          )}
        </div>
      </section>

      {/* ---------- 01 Challenge / overview ---------- */}
      <section aria-labelledby="chal-h" className="nw-wrap nw-section">
        <div className="nw-row nw-inset" style={{ gap: "40px clamp(24px,5vw,80px)" }}>
          <div data-reveal className="nw-sticky" style={{ flex: "1 1 340px", display: "flex", flexDirection: "column", gap: 16 }}>
            <span className="nw-eyebrow">{cs ? "01 — The challenge" : "01 — Overview"}</span>
            <h2 id="chal-h" className="nw-h2 nw-h2-sm">
              {cs ? cs.challengeTitle : p.tagline}
            </h2>
          </div>
          <div style={{ flex: "1.4 1 460px", minWidth: 0, display: "flex", flexDirection: "column", gap: 22 }}>
            <p data-reveal className="nw-big-para">
              {cs ? cs.challenge[0] : p.desc}
            </p>
            {(cs?.challenge[1] ?? p.more) && (
              <p data-reveal className="nw-lead" style={{ lineHeight: 1.6, textWrap: "pretty" }}>
                {cs?.challenge[1] ?? p.more}
              </p>
            )}
          </div>
        </div>
      </section>

      {cs && (
        <>
          {/* ---------- 02 What we built ---------- */}
          <section aria-labelledby="built-h" className="nw-wrap nw-section">
            <div data-reveal className="nw-inset" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <span className="nw-eyebrow">02 — What we built</span>
              <h2 id="built-h" className="nw-h2 nw-h2-sm">
                Three decisions that shaped the product
              </h2>
            </div>
            <div className="nw-mt" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,320px),1fr))", gap: 12 }}>
              {cs.features.map((f, i) => {
                const t = tint(i);
                return (
                  <article key={f.title} data-reveal style={{ borderRadius: 28, background: t.bg, padding: 12, display: "flex", flexDirection: "column", gap: 20 }}>
                    <div
                      className="nw-hatch"
                      style={{
                        aspectRatio: "4/3",
                        borderRadius: 20,
                        backgroundColor: "var(--panel)",
                        display: "flex",
                        alignItems: "flex-end",
                        padding: 14,
                        fontFamily: "var(--font-mono)",
                        fontSize: 11,
                        color: "var(--ink-3)",
                      }}
                    >
                      {f.slot}
                    </div>
                    <div style={{ padding: "0 14px 16px", display: "flex", flexDirection: "column", gap: 10 }}>
                      <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: t.c }}>0{i + 1}</span>
                      <h3 style={{ margin: 0, fontSize: 26, fontWeight: 700, letterSpacing: "-0.03em" }}>{f.title}</h3>
                      <p style={{ margin: 0, fontSize: 16, lineHeight: 1.55, color: "var(--ink-2)" }}>{f.desc}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* ---------- 03 Results ---------- */}
          <section aria-labelledby="res-h" style={{ padding: "clamp(80px,9vw,136px) clamp(12px,2vw,24px) 0" }}>
            <div className="nw-band nw-deep nw-row" style={{ gap: "40px clamp(24px,5vw,80px)", alignItems: "stretch" }}>
              <div data-reveal style={{ flex: "1 1 340px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 40 }}>
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  <span className="nw-eyebrow" style={{ color: "#a78bfa" }}>
                    03 — Results
                  </span>
                  <h2 id="res-h" className="nw-h2 nw-h2-sm">
                    {cs.result.title}
                  </h2>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <span
                    data-count
                    style={{ fontSize: "clamp(88px,11vw,168px)", fontWeight: 900, letterSpacing: "-0.06em", lineHeight: 0.85, color: "#22d3ee" }}
                  >
                    {cs.result.value}
                  </span>
                  <span style={{ fontSize: 17, color: "var(--deep-2)" }}>{cs.result.label}</span>
                </div>
              </div>
              <figure
                data-reveal
                style={{
                  flex: "1.2 1 420px",
                  minWidth: 0,
                  margin: 0,
                  borderRadius: 28,
                  background: "#a78bfa",
                  color: "#140b2e",
                  padding: "clamp(24px,3.4vw,44px)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 40,
                }}
              >
                <blockquote
                  style={{ margin: 0, fontSize: "clamp(21px,2vw,28px)", lineHeight: 1.35, fontWeight: 600, letterSpacing: "-0.02em", textWrap: "pretty" }}
                >
                  “{cs.quote.text}”
                </blockquote>
                <figcaption style={{ display: "flex", gap: 14, alignItems: "center" }}>
                  <span
                    aria-hidden="true"
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 14,
                      background: "#140b2e",
                      color: "#a78bfa",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 800,
                    }}
                  >
                    {cs.quote.initials}
                  </span>
                  <span style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    <strong style={{ fontSize: 16 }}>{cs.quote.name}</strong>
                    <span style={{ fontSize: 14 }}>{cs.quote.role}</span>
                  </span>
                </figcaption>
              </figure>
            </div>
          </section>
        </>
      )}

      {/* ---------- Stack ---------- */}
      {p.stack.length > 0 && (
      <section aria-labelledby="stack-h" className="nw-wrap nw-section">
        <div data-reveal className="nw-inset" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <span className="nw-eyebrow">{cs ? "04" : "02"} — Under the hood</span>
          <h2 id="stack-h" className="nw-h2 nw-h2-sm">
            Stack
          </h2>
        </div>
        <ul
          data-reveal
          style={{
            listStyle: "none",
            margin: "clamp(28px,3vw,40px) 0 0",
            padding: 0,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,240px),1fr))",
            gap: 10,
          }}
        >
          {p.stack.map((name) => (
            <li
              key={name}
              className="nw-card"
              style={{ borderRadius: 22, padding: 22, display: "flex", flexDirection: "column", gap: 28, minHeight: 150 }}
            >
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--ink-3)" }}>
                {cs?.stackRoles[name] ?? stackRole[name] ?? "Tooling"}
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 22, fontWeight: 700, letterSpacing: "-0.02em" }}>
                <TechLogo name={name} size={24} />
                {name}
              </span>
            </li>
          ))}
        </ul>
      </section>
      )}

      {/* ---------- More projects ---------- */}
      <section aria-labelledby="next-h" className="nw-wrap nw-section nw-last">
        <h2 id="next-h" className="nw-sr">
          More projects
        </h2>
        <div className="nw-row" style={{ gap: 12 }}>
          <Link
            href="/projects"
            data-reveal
            className="nw-card nw-hover-ink"
            style={{
              flex: "1 1 300px",
              minHeight: 220,
              padding: "clamp(24px,3vw,36px)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 24,
              transition: "border-color .3s",
            }}
          >
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--ink-3)" }}>← All projects</span>
            <strong style={{ fontSize: "clamp(26px,2.6vw,36px)", letterSpacing: "-0.035em" }}>Back to the catalog</strong>
          </Link>
          <Link
            href={`/projects/${next.slug}`}
            data-reveal
            className="nw-lift nw-lift-sm"
            style={{
              flex: "2 1 460px",
              minHeight: 220,
              borderRadius: 28,
              background: "var(--violet)",
              color: "var(--on-cyan)",
              padding: "clamp(24px,3vw,36px)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 24,
            }}
          >
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 12 }}>Next project · {next.category}</span>
            <span style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 16 }}>
              <strong style={{ fontSize: "clamp(32px,4vw,60px)", letterSpacing: "-0.045em", lineHeight: 1 }}>{next.name}</strong>
              <span aria-hidden="true" style={{ fontSize: 32 }}>
                →
              </span>
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}
