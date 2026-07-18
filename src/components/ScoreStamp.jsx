import React from "react";
import { COLORS } from "../theme.js";

export default function ScoreStamp({ score, label }) {
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const pct = Math.max(0, Math.min(100, score || 0));
  const offset = circumference - (pct / 100) * circumference;

  return (
    <div style={{ width: 128, height: 128, transform: "rotate(-4deg)" }}>
      <svg width="128" height="128" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r={radius} fill="none" stroke={COLORS.paperEdge} strokeWidth="6" />
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke={COLORS.gold}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform="rotate(-90 50 50)"
          style={{ transition: "stroke-dashoffset 1s ease" }}
        />
        <text x="50" y="47" textAnchor="middle" className="font-mono" fontSize="22" fill={COLORS.ink} fontWeight="600">
          {pct}
        </text>
        <text x="50" y="62" textAnchor="middle" className="font-mono" fontSize="7" fill={COLORS.graphiteDark}>
          / 100
        </text>
      </svg>
      <div className="font-display" style={{ color: COLORS.graphiteDark, fontSize: 13, marginTop: 2, textAlign: "center", fontStyle: "italic" }}>
        {label}
      </div>
    </div>
  );
}
