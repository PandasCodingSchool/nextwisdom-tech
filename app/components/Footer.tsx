import Link from "next/link";
import { company, navLinks, services, socialLinks } from "../lib/site-data";
import LogoMark, { Wordmark } from "./LogoMark";

const columns = [
  { title: "Company", items: navLinks.map((l) => ({ label: l.name, href: l.href })) },
  { title: "Services", items: services.map((s) => ({ label: s.name, href: `/services#${s.id}` })) },
  {
    title: "Get in touch",
    items: [
      { label: `${company.office.line1}, ${company.office.line2}`, href: "/contact" },
      { label: company.phone, href: company.phoneHref },
      { label: company.emails[0], href: `mailto:${company.emails[0]}` },
      { label: `Mon–Fri, 9 AM – 6 PM`, href: "/contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="nw-wrap nw-last">
      <div
        className="nw-card"
        style={{ borderRadius: 36, padding: "clamp(28px,4vw,56px)", display: "flex", flexDirection: "column", gap: 48 }}
      >
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,190px),1fr))", gap: 40 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 18, gridColumn: "span 2", maxWidth: 420 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <LogoMark size={40} />
              <Wordmark size={18} />
            </div>
            <p style={{ margin: 0, fontSize: 16, lineHeight: 1.55, color: "var(--ink-2)" }}>
              A software studio in Bangalore building web, mobile, cloud and AI products for businesses, NGOs and public
              bodies.
            </p>
            {socialLinks.length > 0 && (
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {socialLinks.map((s) => (
                  <a key={s.name} href={s.href} aria-label={`Nextwisdom Tech on ${s.name}`} className="nw-social">
                    {s.name}
                  </a>
                ))}
              </div>
            )}
          </div>
          {columns.map((c) => (
            <div key={c.title} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <h2 className="nw-label" style={{ color: "var(--ink-3)" }}>
                {c.title}
              </h2>
              <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 10, fontSize: 15 }}>
                {c.items.map((i) => (
                  <li key={i.label}>
                    {i.href.startsWith("/") ? (
                      <Link href={i.href} style={{ color: "var(--ink-2)" }}>
                        {i.label}
                      </Link>
                    ) : (
                      <a href={i.href} style={{ color: "var(--ink-2)" }}>
                        {i.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div
          style={{
            paddingTop: 22,
            borderTop: "1px solid var(--line)",
            display: "flex",
            flexWrap: "wrap",
            gap: "12px 24px",
            justifyContent: "space-between",
            fontSize: 14,
            color: "var(--ink-3)",
          }}
        >
          <span>© {new Date().getFullYear()} Nextwisdom Tech. All rights reserved.</span>
          <span style={{ display: "flex", gap: 20 }}>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
