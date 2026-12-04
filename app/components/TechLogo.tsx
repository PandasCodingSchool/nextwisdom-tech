"use client";

import { useState } from "react";
import { techColor, techLogo } from "../lib/site-data";

/**
 * Brand logo for a technology (from cdn.simpleicons.org). Monochrome marks swap with the theme.
 * Falls back to the small brand-coloured square if the logo is unavailable.
 */
export default function TechLogo({ name, size = 20 }: { name: string; size?: number }) {
  const [failed, setFailed] = useState(false);
  const logo = techLogo(name);

  if (!logo || failed) {
    return (
      <span
        aria-hidden="true"
        style={{ width: 12, height: 12, margin: (size - 12) / 2, borderRadius: 4, background: techColor(name), flex: "none" }}
      />
    );
  }

  const img = (src: string, className?: string) => (
    // eslint-disable-next-line @next/next/no-img-element -- tiny external SVGs; next/image adds nothing here
    <img
      src={src}
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      loading="lazy"
      className={className}
      onError={() => setFailed(true)}
      style={{ flex: "none", width: size, height: size }}
    />
  );

  return logo.light === logo.dark ? (
    img(logo.light)
  ) : (
    <>
      {img(logo.light, "nw-only-light")}
      {img(logo.dark, "nw-only-dark")}
    </>
  );
}
