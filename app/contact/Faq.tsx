"use client";

import { useState } from "react";
import { faqs } from "../lib/site-data";

/** Accordion; the first answer starts open. */
export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <div style={{ flex: "1.4 1 460px", minWidth: 0, display: "flex", flexDirection: "column", gap: 8 }}>
      {faqs.map((q, i) => {
        const isOpen = open === i;
        return (
          <div key={q.q} data-reveal data-open={isOpen} className="nw-faq">
            <h3 style={{ margin: 0 }}>
              <button
                type="button"
                id={`faq-b${i}`}
                aria-expanded={isOpen}
                aria-controls={`faq-p${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="nw-faq-btn"
              >
                {q.q}
                <span aria-hidden="true" className="nw-faq-icon">
                  +
                </span>
              </button>
            </h3>
            <div id={`faq-p${i}`} role="region" aria-labelledby={`faq-b${i}`} className="nw-faq-panel">
              <div style={{ overflow: "hidden" }}>
                <p className="nw-body" style={{ padding: "0 24px 24px", maxWidth: "62ch", lineHeight: 1.6 }}>
                  {q.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
