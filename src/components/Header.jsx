import React from "react";
import { COLORS } from "../theme.js";

export default function Header() {
  return (
    <div style={{ marginBottom: 36 }}>
      <div
        className="font-mono"
        style={{ color: COLORS.gold, fontSize: 12, letterSpacing: "0.18em", marginBottom: 10 }}
      >
        100% FREE · RUNS LOCALLY IN YOUR BROWSER
      </div>
      <h1
        className="font-display"
        style={{ color: COLORS.paper, fontSize: 44, fontWeight: 500, lineHeight: 1.1, margin: 0 }}
      >
        Resume Analyser
      </h1>
      <p
        className="font-display"
        style={{ color: COLORS.graphite, fontSize: 17, marginTop: 10, maxWidth: 600, fontStyle: "italic" }}
      >
        Paste your draft. Get it back marked up — score, gaps, and margin notes. No API key,
        no account, no cost: every check happens on your device.
      </p>
    </div>
  );
}

