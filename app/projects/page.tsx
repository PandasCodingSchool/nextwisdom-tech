import type { Metadata } from "next";
import { Breadcrumb, CtaBand } from "../components/ui";
import { projects } from "../lib/site-data";
import ProjectGrid from "./ProjectGrid";

export const metadata: Metadata = {
  title: "Our Projects | Nextwisdom Tech - Client Work & In-House Products",
  description: "Websites and apps built by Nextwisdom Tech: Shree Balaji Enterprise Services, Moonlight Tailors, Vivaanya Physiotherapy & Rehab, and our own products MoodFood and Panda Coding School.",
  keywords: ["Nextwisdom Tech projects", "website development Bangalore", "app development India", "MoodFood", "Panda Coding School"],
  openGraph: {
    title: "Our Projects | Nextwisdom Tech",
    description: "Client websites and in-house products, built and shipped by Nextwisdom Tech.",
    url: "https://nextwisdomtech.com/projects",
    type: "website",
  },
  alternates: {
    canonical: "https://nextwisdomtech.com/projects",
  },
};

const summary = [
  { value: projects.length, label: "Featured projects", bg: "var(--deep)", lc: "var(--deep-2)", c: "#eef3f5" },
  { value: projects.filter((p) => p.kind === "Client project").length, label: "Client projects", bg: "var(--cyan-t)", lc: "var(--ink-2)", c: "var(--cyan)" },
  { value: projects.filter((p) => p.kind === "In-house product").length, label: "In-house products", bg: "var(--violet-t)", lc: "var(--ink-2)", c: "var(--violet)" },
];

export default function ProjectsPage() {
  return (
    <>
      <section aria-labelledby="hero-h" className="nw-wrap nw-top">
        <div className="nw-row nw-gap">
          <div className="nw-hero-card nw-rise" style={{ flex: "2 1 620px", minWidth: 0, gap: 48, minHeight: "clamp(380px,36vw,500px)" }}>
            <div aria-hidden="true" className="nw-gridbg" />
            <Breadcrumb tone="violet" items={[{ label: "Home", href: "/" }, { label: "Projects" }]} />
            <div className="nw-relative" style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              <h1 id="hero-h" className="nw-h1">
                Work that is <span style={{ color: "var(--violet)" }}>live</span> and in use.
              </h1>
              <p className="nw-hero-lead" style={{ maxWidth: "56ch" }}>
                A selection from the 10+ projects we have delivered: websites for construction firms, clinics and local businesses, and products
                of our own that we design, build and run ourselves.
              </p>
            </div>
          </div>
          <dl
            className="nw-rise-2 nw-gap"
            style={{ flex: "1 1 300px", minWidth: 0, margin: 0, display: "flex", flexDirection: "column" }}
          >
            {summary.map((s) => (
              <div
                key={s.label}
                style={{
                  flex: 1,
                  minHeight: 120,
                  borderRadius: 22,
                  background: s.bg,
                  padding: "20px 24px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-end",
                  gap: 16,
                }}
              >
                <dt style={{ fontSize: 15, color: s.lc }}>{s.label}</dt>
                <dd style={{ margin: 0, fontSize: "clamp(44px,4.6vw,68px)", fontWeight: 800, letterSpacing: "-0.05em", lineHeight: 0.9, color: s.c }}>
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="grid-h" className="nw-wrap nw-section-sm">
        <h2 id="grid-h" className="nw-sr">
          All projects
        </h2>
        <ProjectGrid />
      </section>

      <CtaBand
        tone="violet"
        title="Have an idea we should build?"
        text="We are always looking for meaningful problems to solve. Reach out and let's build something impactful together."
        primary={{ href: "/contact", label: "Let's talk" }}
      />
    </>
  );
}
