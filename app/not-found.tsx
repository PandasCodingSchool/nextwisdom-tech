import Link from "next/link";

export default function NotFound() {
  return (
    <div className="nw-wrap nw-top">
      <div
        className="nw-card nw-rise"
        style={{
          padding: "clamp(32px,6vw,88px) clamp(24px,5vw,72px)",
          minHeight: "clamp(520px,60vh,720px)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          gap: 24,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          aria-hidden="true"
          className="nw-gridbg"
          style={{
            WebkitMaskImage: "radial-gradient(circle at 50% 40%,#000,transparent 65%)",
            maskImage: "radial-gradient(circle at 50% 40%,#000,transparent 65%)",
          }}
        />
        <p
          aria-hidden="true"
          className="nw-relative"
          style={{
            margin: 0,
            display: "flex",
            alignItems: "center",
            gap: ".04em",
            fontSize: "clamp(140px,24vw,320px)",
            fontWeight: 900,
            letterSpacing: "-0.06em",
            lineHeight: 0.85,
          }}
        >
          <span>4</span>
          <span style={{ position: "relative", width: ".72em", height: ".72em", display: "inline-block", margin: "0 .03em" }}>
            <span style={{ position: "absolute", inset: 0, borderRadius: "50%", border: ".1em solid var(--ink)" }} />
            <span style={{ position: "absolute", inset: 0, animation: "nw-spin 9s linear infinite" }}>
              <span style={{ position: "absolute", left: ".02em", top: ".04em", width: ".22em", height: ".22em", borderRadius: "50%", background: "var(--cyan)" }} />
              <span
                style={{ position: "absolute", right: ".02em", bottom: ".04em", width: ".22em", height: ".22em", borderRadius: "50%", background: "var(--violet)" }}
              />
            </span>
          </span>
          <span>4</span>
        </p>
        <h1 className="nw-relative" style={{ margin: 0, fontSize: "clamp(32px,3.6vw,52px)", fontWeight: 800, letterSpacing: "-0.04em" }}>
          Page not found
        </h1>
        <p className="nw-lead nw-relative" style={{ maxWidth: "44ch" }}>
          Sorry, the page you are looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="nw-relative" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 10, marginTop: 8 }}>
          <Link href="/" className="nw-btn nw-btn--primary">
            Go home <span aria-hidden="true">→</span>
          </Link>
          <Link href="/contact" className="nw-btn nw-btn--outline">
            Contact us
          </Link>
        </div>
        <nav
          aria-label="Popular pages"
          className="nw-relative"
          style={{ marginTop: 24, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 8, fontSize: 15 }}
        >
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--ink-3)", alignSelf: "center", marginRight: 4 }}>Or try</span>
          {[
            ["Services", "/services"],
            ["Projects", "/projects"],
            ["About", "/about"],
          ].map(([label, href]) => (
            <Link key={href} href={href} style={{ padding: "8px 12px", borderRadius: 10, background: "var(--panel-2)" }}>
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
