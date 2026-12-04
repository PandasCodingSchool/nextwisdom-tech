"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks } from "../lib/site-data";
import LogoMark, { Wordmark } from "./LogoMark";

type Theme = "light" | "dark";

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<Theme | null>(null);
  const [hidden, setHidden] = useState(false);

  // The pre-paint script in layout.tsx has already set data-theme; read it back after hydration.
  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setHidden(false);
  }, [pathname]);

  // Hide the header while scrolling down, bring it back as soon as the user scrolls up.
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const delta = y - lastY;
        if (y < 80) setHidden(false);
        else if (delta > 6) setHidden(true);
        else if (delta < -6) setHidden(false);
        if (Math.abs(delta) > 6 || y < 80) lastY = y;
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
    setTheme(next);
  };

  const isCurrent = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <div
      className="nw-header-shell"
      data-hidden={hidden && !menuOpen}
      // Keyboard users tabbing into the header always get it back.
      onFocusCapture={() => setHidden(false)}
    >
      <a href="#main" className="nw-skip">
        Skip to content
      </a>
      <header className="nw-header">
        <Link href="/" aria-label="Nextwisdom Tech home" style={{ display: "flex", alignItems: "center", gap: 10, color: "var(--ink)" }}>
          <LogoMark size={40} />
          <span style={{ display: "flex", flexDirection: "column", gap: 1 }}>
            <Wordmark />
            <span className="nw-tagline nw-xwide-only">Smart Solutions, Smarter Tomorrow</span>
          </span>
        </Link>

        <nav aria-label="Main" className="nw-nav nw-wide-only">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} aria-current={isCurrent(l.href) ? "page" : undefined}>
              {l.name}
            </Link>
          ))}
        </nav>

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            className="nw-icon-btn nw-theme-btn"
          >
            <span
              aria-hidden="true"
              style={{
                width: 16,
                height: 16,
                borderRadius: "50%",
                border: "2px solid var(--ink)",
                background: "linear-gradient(90deg,var(--ink) 50%,transparent 50%)",
              }}
            />
          </button>
          <Link href="/contact" className="nw-get-started nw-wide-only">
            Get Started <span aria-hidden="true">→</span>
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="nw-menu"
            aria-label="Menu"
            className="nw-icon-btn nw-menu-btn nw-narrow-only"
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div id="nw-menu" className="nw-menu">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="nw-menu-link" aria-current={isCurrent(l.href) ? "page" : undefined}>
              {l.name}
            </Link>
          ))}
          <Link
            href="/contact"
            className="nw-get-started"
            style={{ marginTop: 6, height: 52, justifyContent: "center", fontWeight: 700 }}
          >
            Get Started →
          </Link>
        </div>
      )}
    </div>
  );
}
