import { Wordmark } from "./LogoMark";

/** Full-page loader: the orbit mark spinning, wordmark and an indeterminate bar. */
export default function LoadingSpinner() {
  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 28,
        padding: 24,
      }}
    >
      <div aria-hidden="true" style={{ position: "relative", width: 112, height: 112 }}>
        <span style={{ position: "absolute", inset: 12, borderRadius: "50%", border: "9px solid var(--ink)" }} />
        <span style={{ position: "absolute", inset: 0, animation: "nw-spin 1.6s cubic-bezier(.6,.1,.4,.9) infinite" }}>
          <span
            style={{
              position: "absolute",
              left: 9,
              top: 11,
              width: 29,
              height: 29,
              borderRadius: "50%",
              background: "var(--cyan)",
              boxShadow: "0 0 0 6px var(--bg)",
            }}
          />
          <span
            style={{
              position: "absolute",
              right: 9,
              bottom: 11,
              width: 29,
              height: 29,
              borderRadius: "50%",
              background: "var(--violet)",
              boxShadow: "0 0 0 6px var(--bg)",
            }}
          />
        </span>
      </div>
      <Wordmark size={22} />
      <div aria-hidden="true" style={{ width: 180, height: 4, borderRadius: 4, background: "var(--panel-2)", overflow: "hidden" }}>
        <span
          style={{
            display: "block",
            width: "40%",
            height: "100%",
            borderRadius: 4,
            background: "var(--cyan)",
            animation: "nw-bar 1.3s cubic-bezier(.6,.1,.4,.9) infinite",
          }}
        />
      </div>
      <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--ink-3)" }}>Loading page…</span>
    </div>
  );
}
