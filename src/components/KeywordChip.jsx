import React from "react";
import { COLORS } from "../theme.js";

export default function KeywordChip({ text, matched }) {
  return (
    <span
      className="font-mono"
      style={{
        display: "inline-block",
        fontSize: 12,
        padding: "4px 10px",
        borderRadius: 3,
        border: `1px solid ${matched ? COLORS.teal : COLORS.coral}`,
        color: matched ? COLORS.teal : COLORS.coral,
        background: matched ? "rgba(62,124,116,0.08)" : "rgba(193,85,59,0.08)",
        margin: "0 6px 6px 0",
      }}
    >
      {matched ? "+ " : "− "}
      {text}
    </span>
  );
}
