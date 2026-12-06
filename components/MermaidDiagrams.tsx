"use client";

import { useEffect, useState } from "react";

// Renders every <pre class="mermaid"> block on the page to SVG. Mermaid is large,
// so it's only downloaded on lessons that actually contain diagrams.
// Wide diagrams keep a readable size and scroll sideways instead of shrinking,
// and every diagram gets an "Expand" button that opens it full screen.

let initialized = false;
const MIN_SCALE = 0.85; // never shrink a diagram below 85% of its natural size

export default function MermaidDiagrams() {
  const [expanded, setExpanded] = useState<{ html: string; natural: number } | null>(null);

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("pre.mermaid:not([data-processed])"));
    if (!nodes.length) return;
    let cancelled = false;

    (async () => {
      // Mermaid's hover tooltips call selection.transition(), which d3-transition adds to
      // d3-selection as a side effect. Mermaid imports it via "d3", whose package is marked
      // side-effect-free, so bundlers can drop it ("tooltipElem.transition is not a function").
      // Loading d3-transition directly guarantees the method exists.
      const [{ default: mermaid }] = await Promise.all([import("mermaid"), import("d3-transition")]);
      if (cancelled) return;
      if (!initialized) {
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          theme: "base",
          fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif",
          // Compact layouts so diagrams fit the reading column without tiny text.
          sequence: {
            width: 92,
            actorMargin: 22,
            diagramMarginX: 4,
            diagramMarginY: 4,
            boxMargin: 8,
            messageMargin: 30,
            mirrorActors: false,
            actorFontSize: 14,
            messageFontSize: 14,
            noteFontSize: 13,
          },
          flowchart: { nodeSpacing: 32, rankSpacing: 40, padding: 8, diagramPadding: 4 },
          themeVariables: {
            background: "#fffdf8",
            primaryColor: "#f7f2e8",
            primaryTextColor: "#1b2440",
            primaryBorderColor: "#1b2440",
            secondaryColor: "#f3e5c3",
            tertiaryColor: "#fffdf8",
            lineColor: "#2c3a63",
            textColor: "#1b2440",
            fontSize: "15px",
            actorBkg: "#1b2440",
            actorTextColor: "#f7f2e8",
            actorBorder: "#1b2440",
            signalColor: "#1b2440",
            signalTextColor: "#1b2440",
            noteBkgColor: "#f3e5c3",
            noteBorderColor: "#a9822f",
            clusterBkg: "#fffdf8",
            clusterBorder: "#a9822f",
          },
        });
        initialized = true;
      }
      try {
        await mermaid.run({ nodes });
      } catch (err) {
        // A broken diagram shouldn't break the lesson; its source stays visible.
        console.error("Mermaid failed to render a diagram", err);
      }
      if (cancelled) return;

      for (const node of nodes) {
        const svg = node.querySelector("svg");
        const figure = node.closest("figure");
        if (!svg || !figure || figure.querySelector(".diagram-expand")) continue;

        // Keep wide diagrams readable: scroll sideways rather than shrink.
        const natural = svg.viewBox?.baseVal?.width || 0;
        const available = node.clientWidth;
        if (natural && available && natural * MIN_SCALE > available) {
          svg.style.maxWidth = "none";
          svg.style.width = `${Math.round(natural * MIN_SCALE)}px`;
          figure.classList.add("diagram-wide");
        }

        const button = document.createElement("button");
        button.type = "button";
        button.className = "diagram-expand";
        button.textContent = "⤢ Expand";
        button.setAttribute("aria-label", "Expand diagram");
        button.addEventListener("click", () => setExpanded({ html: svg.outerHTML, natural }));
        figure.prepend(button);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!expanded) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setExpanded(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [expanded]);

  if (!expanded) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Diagram"
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy/60 p-4 backdrop-blur-sm"
      onMouseDown={(e) => e.target === e.currentTarget && setExpanded(null)}
    >
      <div className="relative max-h-[92vh] w-full max-w-[min(96vw,1400px)] overflow-auto rounded-2xl bg-paper p-6 shadow-2xl">
        <button
          type="button"
          onClick={() => setExpanded(null)}
          className="btn btn-primary btn-sm sticky left-full top-0 z-10"
          autoFocus
        >
          Close ✕
        </button>
        {/* Same SVG Mermaid produced for this page (strict mode), scaled up to fill the
            dialog: up to 1.6x its natural size, never wider than the screen. */}
        <div
          className="diagram-full mx-auto"
          style={{ width: expanded.natural ? `min(${Math.round(expanded.natural * 1.6)}px, 100%)` : "100%" }}
          dangerouslySetInnerHTML={{ __html: expanded.html }}
        />
      </div>
    </div>
  );
}
