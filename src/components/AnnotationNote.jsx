import React from "react";
import { PenLine } from "lucide-react";
import { COLORS } from "../theme.js";

export default function AnnotationNote({ section, note, index }) {
  const rotate = index % 2 === 0 ? -1.5 : 1.2;

  return (
    <div
      className="fade-up"
      style={{animationDelay: `${index * 90}ms`,display: "flex",alignItems: "flex-start",gap: 10,marginBottom: 14,}}>
      <div style={{ paddingTop: 3 }}>
        <PenLine size={14} color={COLORS.teal} />
      </div>
      <div style={{
          background: COLORS.paper,
          border: `1px solid ${COLORS.paperEdge}`,
          borderLeft: `3px solid ${COLORS.teal}`,
          borderRadius: 2,
          padding: "10px 14px",
          transform: `rotate(${rotate}deg)`,
          boxShadow: "0 2px 6px rgba(20,24,28,0.15)",
          maxWidth: 440,
        }}>

        <div className="font-mono"
          style={{ fontSize: 10, letterSpacing: "0.08em", color: COLORS.graphiteDark, marginBottom: 4 }}>
          {section?.toUpperCase()}
        </div>
        <div className="font-display" style={{ fontSize: 15, color: COLORS.ink, lineHeight: 1.4, fontStyle: "italic" }}>
          {note}
        </div>
      </div>
    </div>
  );
}
