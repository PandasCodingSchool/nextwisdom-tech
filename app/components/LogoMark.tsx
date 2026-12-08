/** "Orbit" mark (design option 1c): one ring with a cyan and a violet node. The ring follows the theme ink colour. */
/** `size` is a pixel number or any CSS length (e.g. "var(--x)") so it can change with screen width. */
export default function LogoMark({ size = 40 }: { size?: number | string }) {
  return (
    <span
      aria-hidden="true"
      style={{
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        flex: "none",
        width: "1em",
        height: "1em",
        fontSize: size,
      }}
    >
      <span
        style={{
          position: "absolute",
          width: ".78em",
          height: ".78em",
          borderRadius: "50%",
          border: ".08em solid var(--ink)",
        }}
      />
      <span
        style={{
          position: "absolute",
          left: ".08em",
          top: ".1em",
          width: ".26em",
          height: ".26em",
          borderRadius: "50%",
          background: "#22d3ee",
        }}
      />
      <span
        style={{
          position: "absolute",
          right: ".08em",
          bottom: ".1em",
          width: ".26em",
          height: ".26em",
          borderRadius: "50%",
          background: "#a78bfa",
        }}
      />
    </span>
  );
}

export function Wordmark({ size = 17 }: { size?: number | string }) {
  return (
    <span style={{ fontSize: size, fontWeight: 600, letterSpacing: "-0.02em", whiteSpace: "nowrap" }}>
      Nextwisdom <strong style={{ fontWeight: 800, color: "var(--cyan)" }}>Tech</strong>
    </span>
  );
}
