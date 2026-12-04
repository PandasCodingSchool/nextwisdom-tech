import type { Metadata } from "next";
import { Breadcrumb } from "../components/ui";
import { businessHours, company, nextSteps, socialLinks } from "../lib/site-data";
import ContactForm from "./ContactForm";
import Faq from "./Faq";

export const metadata: Metadata = {
  title: "Contact Us | Nextwisdom Tech - Get in Touch",
  description: "Contact Nextwisdom Tech for software development, AI solutions, and digital transformation services. Located in Brookefield, Bangalore. Call +91-8630211986 or email info@nextwisdomtech.com.",
  keywords: ["contact Nextwisdom Tech", "software company Bangalore", "hire developers India", "IT company Karnataka"],
  openGraph: {
    title: "Contact Us | Nextwisdom Tech",
    description: "Get in touch with our team to discuss your project and start your digital transformation journey.",
    url: "https://nextwisdomtech.com/contact",
    type: "website",
  },
  alternates: {
    canonical: "https://nextwisdomtech.com/contact",
  },
};

const sideCard = { borderRadius: 24, padding: 24, display: "flex", flexDirection: "column" } as const;

export default function ContactPage() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section aria-labelledby="hero-h" className="nw-wrap nw-top">
        <div className="nw-row nw-gap">
          <div className="nw-hero-card nw-rise" style={{ flex: "2 1 620px", minWidth: 0, gap: 40, minHeight: "clamp(320px,30vw,420px)" }}>
            <div aria-hidden="true" className="nw-gridbg" />
            <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
            <div className="nw-relative" style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <h1 id="hero-h" className="nw-h1">
                Let&apos;s talk about your <span style={{ color: "var(--cyan)" }}>project</span>.
              </h1>
              <p className="nw-hero-lead" style={{ maxWidth: "54ch" }}>
                Tell us what you&apos;re building and who it&apos;s for. The first conversation is free, and you&apos;ll talk
                to an engineer, not a salesperson.
              </p>
            </div>
          </div>
          <div
            className="nw-deep nw-rise-2"
            style={{ flex: "1 1 320px", minWidth: 0, borderRadius: 28, padding: "clamp(24px,2.6vw,32px)", display: "flex", flexDirection: "column", gap: 22 }}
          >
            <h2 className="nw-label" style={{ color: "#22d3ee" }}>
              What happens next
            </h2>
            <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 18 }}>
              {nextSteps.map((n, i) => (
                <li key={n.title} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                  <span
                    aria-hidden="true"
                    style={{
                      flex: "none",
                      width: 32,
                      height: 32,
                      borderRadius: 10,
                      border: `1px solid ${n.c}`,
                      color: n.c,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "var(--font-mono)",
                      fontSize: 13,
                      fontWeight: 600,
                    }}
                  >
                    0{i + 1}
                  </span>
                  <span style={{ display: "flex", flexDirection: "column", gap: 3, paddingTop: 4 }}>
                    <strong style={{ fontSize: 17 }}>{n.title}</strong>
                    <span style={{ fontSize: 15, lineHeight: 1.45, color: "var(--deep-2)" }}>{n.desc}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ---------- Form + details ---------- */}
      <section aria-label="Contact form and details" className="nw-wrap" style={{ paddingTop: "clamp(10px,1.2vw,16px)" }}>
        <div className="nw-row nw-gap" style={{ alignItems: "flex-start" }}>
          <div className="nw-card" style={{ flex: "1.5 1 560px", minWidth: 0, padding: "clamp(24px,3.4vw,48px)" }}>
            <ContactForm />
          </div>

          <aside aria-label="Contact details" className="nw-gap" style={{ flex: "1 1 340px", minWidth: 0, display: "flex", flexDirection: "column" }}>
            <div data-reveal className="nw-card" style={{ ...sideCard, gap: 10 }}>
              <h2 className="nw-label" style={{ color: "var(--ink-3)" }}>
                Our office
              </h2>
              <strong style={{ fontSize: 24, letterSpacing: "-0.025em" }}>{company.office.city}</strong>
              <address style={{ fontStyle: "normal", fontSize: 16, lineHeight: 1.5, color: "var(--ink-2)" }}>
                {company.office.line1}
                <br />
                {company.office.line2}
              </address>
              <a href={company.office.map} target="_blank" rel="noopener noreferrer" style={{ fontWeight: 700, fontSize: 15, color: "var(--cyan)" }}>
                Get directions →
              </a>
            </div>
            <div data-reveal style={{ ...sideCard, gap: 16, background: "var(--cyan-t)" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <h2 className="nw-label" style={{ color: "var(--cyan)" }}>
                  Phone
                </h2>
                <a href={company.phoneHref} style={{ fontSize: "clamp(22px,2vw,28px)", fontWeight: 800, letterSpacing: "-0.03em" }}>
                  {company.phone}
                </a>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <h2 className="nw-label" style={{ color: "var(--cyan)" }}>
                  Email
                </h2>
                {company.emails.map((e) => (
                  <a key={e} href={`mailto:${e}`} style={{ fontSize: 17, fontWeight: 600 }}>
                    {e}
                  </a>
                ))}
              </div>
            </div>
            <div data-reveal className="nw-card" style={{ ...sideCard, gap: 12 }}>
              <h2 className="nw-label" style={{ color: "var(--ink-3)" }}>
                Business hours
              </h2>
              <dl style={{ margin: 0, display: "flex", flexDirection: "column", gap: 10, fontSize: 16 }}>
                {businessHours.map((h) => (
                  <div key={h.k} style={{ display: "flex", justifyContent: "space-between", gap: 16, paddingTop: 10, borderTop: "1px solid var(--line)" }}>
                    <dt style={{ color: "var(--ink-2)" }}>{h.k}</dt>
                    <dd style={{ margin: 0, fontWeight: 600, textAlign: "right" }}>{h.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            {socialLinks.length > 0 && (
            <div
              data-reveal
              className="nw-card"
              style={{
                borderRadius: 24,
                padding: "20px 24px",
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
              }}
            >
              <h2 className="nw-label" style={{ color: "var(--ink-3)" }}>
                Follow us
              </h2>
              <div style={{ display: "flex", gap: 8 }}>
                {socialLinks.map((s) => (
                  <a key={s.name} href={s.href} className="nw-social">
                    {s.name}
                  </a>
                ))}
              </div>
            </div>
            )}
          </aside>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section aria-labelledby="faq-h" className="nw-wrap nw-section">
        <div className="nw-row nw-inset" style={{ gap: "40px clamp(24px,5vw,80px)" }}>
          <div data-reveal className="nw-sticky" style={{ flex: "1 1 340px", display: "flex", flexDirection: "column", gap: 16 }}>
            <span className="nw-eyebrow">FAQ</span>
            <h2 id="faq-h" className="nw-h2">
              Frequently asked questions
            </h2>
            <p className="nw-lead">Quick answers to common questions about our services.</p>
          </div>
          <Faq />
        </div>
      </section>

      {/* ---------- Call band ---------- */}
      <section aria-labelledby="call-h" className="nw-last" style={{ padding: "clamp(80px,9vw,136px) clamp(12px,2vw,24px) clamp(12px,2vw,24px)" }}>
        <div
          data-reveal
          className="nw-band nw-deep"
          style={{
            padding: "clamp(32px,6vw,88px)",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,420px),1fr))",
            gap: "32px 64px",
            alignItems: "end",
          }}
        >
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              right: "-10%",
              top: "-50%",
              width: "55%",
              aspectRatio: 1,
              borderRadius: "50%",
              background: "radial-gradient(circle,rgba(34,211,238,.2),transparent 65%)",
            }}
          />
          <h2 id="call-h" className="nw-h2-xl nw-relative">
            Rather just talk it through?
          </h2>
          <div className="nw-relative" style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <p style={{ margin: 0, fontSize: 19, lineHeight: 1.5, maxWidth: "44ch", color: "var(--deep-2)" }}>
              Call us for a free consultation. We&apos;re available {company.hours}.
            </p>
            <a
              href={company.phoneHref}
              className="nw-btn"
              style={{ alignSelf: "flex-start", background: "#22d3ee", color: "#04161b" }}
            >
              <span aria-hidden="true" style={{ width: 10, height: 10, borderRadius: "50%", background: "#04161b", animation: "nw-pulse 2s infinite" }} />
              Call now: {company.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
