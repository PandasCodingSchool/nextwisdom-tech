import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

type Crumb = { label: string; href?: string };

/** Breadcrumb chips used at the top of every inner-page hero. The last crumb is the current page. */
export function Breadcrumb({ items, tone = "cyan" }: { items: Crumb[]; tone?: "cyan" | "violet" }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="nw-relative"
      style={{ display: "flex", flexWrap: "wrap", gap: 8, fontFamily: "var(--font-mono)", fontSize: 12 }}
    >
      {items.map((c) =>
        c.href ? (
          <Link key={c.label} href={c.href} className="nw-chip" style={{ background: "var(--panel-2)", color: "var(--ink-2)" }}>
            {c.label}
          </Link>
        ) : (
          <span
            key={c.label}
            aria-current="page"
            className="nw-chip"
            style={{ background: `var(--${tone}-t)`, color: `var(--${tone})` }}
          >
            {c.label}
          </span>
        )
      )}
    </nav>
  );
}

/** Numbered eyebrow + large heading, with an optional supporting paragraph on the right. */
export function SectionHead({
  id,
  eyebrow,
  title,
  aside,
  size,
}: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  aside?: ReactNode;
  size?: "sm";
}) {
  return (
    <div
      data-reveal
      className="nw-inset"
      style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "20px 48px" }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 760 }}>
        <span className="nw-eyebrow">{eyebrow}</span>
        <h2 id={id} className={`nw-h2 ${size === "sm" ? "nw-h2-sm" : ""}`}>
          {title}
        </h2>
      </div>
      {aside && (
        <p className="nw-lead" style={{ maxWidth: "40ch" }}>
          {aside}
        </p>
      )}
    </div>
  );
}

type Action = { href: string; label: string };

/** Full-width coloured call-to-action band that closes most pages. */
export function CtaBand({
  title,
  text,
  primary,
  secondary,
  tone = "cyan",
}: {
  title: string;
  text: string;
  primary: Action;
  secondary?: Action;
  tone?: "cyan" | "violet";
}) {
  return (
    <section aria-labelledby="cta-h" className="nw-wrap nw-section nw-last">
      <div data-reveal className="nw-cta" style={{ "--accent": `var(--${tone})` } as CSSProperties}>
        <div aria-hidden="true" className="nw-ring" style={{ right: "-8%" }} />
        <div aria-hidden="true" className="nw-ring" style={{ right: "12%" }} />
        <h2 id="cta-h" className="nw-h2-xl nw-relative">
          {title}
        </h2>
        <div className="nw-relative" style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <p style={{ margin: 0, fontSize: 19, lineHeight: 1.5, maxWidth: "44ch" }}>{text}</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <Link href={primary.href} className="nw-btn nw-btn--on-accent">
              {primary.label} <span aria-hidden="true">→</span>
            </Link>
            {secondary && (
              <Link href={secondary.href} className="nw-btn nw-btn--ghost">
                {secondary.label}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Screenshot (or placeholder label) inside a device frame. */
export function Screenshot({ src, alt, label, sizes }: { src?: string; alt: string; label: string; sizes: string }) {
  if (!src) return <div className="nw-shot nw-hatch-dark">{label}</div>;
  return (
    <div className="nw-shot" style={{ position: "relative", padding: 0, overflow: "hidden" }}>
      <Image src={src} alt={alt} fill sizes={sizes} style={{ objectFit: "cover", objectPosition: "top center" }} />
    </div>
  );
}

/** Browser window or phone used on project covers; shows the screenshot when there is one, else a labelled placeholder. */
export function DeviceMock({
  frame,
  host,
  shot,
  src,
  size = "card",
}: {
  frame: "browser" | "phone";
  host?: string;
  shot: string;
  src?: string;
  size?: "card" | "feature";
}) {
  if (frame === "phone") {
    return (
      <div className="nw-phone" style={{ width: size === "feature" ? "38%" : "36%", height: "92%" }}>
        <span className="nw-phone-notch" />
        <div className="nw-shot nw-hatch-dark" style={{ borderRadius: "18px 18px 0 0", fontSize: 11 }}>
          {shot}
        </div>
      </div>
    );
  }
  return (
    <div className="nw-browser" style={{ width: size === "feature" ? "88%" : "86%", height: size === "feature" ? "88%" : "84%" }}>
      <div className="nw-browser-bar">
        <i />
        <i />
        <i />
        <span style={{ marginLeft: 10, fontFamily: "var(--font-mono)", fontSize: 10, color: "#8d9aa4" }}>{host}</span>
      </div>
      <Screenshot src={src} alt={shot} label={shot} sizes="(min-width:1080px) 600px, 90vw" />
    </div>
  );
}
