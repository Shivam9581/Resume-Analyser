import React from "react";
import { Stamp, CheckCircle2, XCircle } from "lucide-react";
import { COLORS } from "../theme.js";
import ScoreStamp from "./ScoreStamp.jsx";
import KeywordChip from "./KeywordChip.jsx";
import AnnotationNote from "./AnnotationNote.jsx";

const divider = (
  <hr style={{ border: "none", borderTop: `1px dashed ${COLORS.paperEdge}`, margin: "20px 0" }} />
);

export default function ResultsPanel({ result, resultRef }) {
  return (
    <div ref={resultRef} className="fade-up" style={{ marginTop: 40 }}>
      <div style={{ background: COLORS.paper, borderRadius: 6, padding: 28, boxShadow: "0 12px 30px rgba(0,0,0,0.35)" }}>
        <div style={{ display: "flex", gap: 24, alignItems: "center", flexWrap: "wrap", marginBottom: 20 }}>
          <ScoreStamp score={result.overallScore} label="Overall" />
          <ScoreStamp score={result.atsScore} label="ATS Match" />
          <div style={{ flex: 1, minWidth: 220 }}>
            <div
              className="font-mono"
              style={{
                fontSize: 11,
                letterSpacing: "0.08em",
                color: COLORS.graphiteDark,
                marginBottom: 6,
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <Stamp size={13} /> EDITOR'S SUMMARY
            </div>
            <p className="font-display" style={{ fontSize: 19, color: COLORS.ink, lineHeight: 1.4, margin: 0, fontStyle: "italic" }}>
              "{result.summary}"
            </p>
          </div>
        </div>

        {divider}

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginBottom: 24 }}>
          <div>
            <div className="font-mono" style={{ fontSize: 11, letterSpacing: "0.08em", color: COLORS.teal, marginBottom: 10 }}>
              WHAT LANDS
            </div>
            {(result.strengths || []).map((s, i) => (
              <div key={i} style={{ display: "flex", gap: 8, marginBottom: 8, alignItems: "flex-start" }}>
                <CheckCircle2 size={15} color={COLORS.teal} style={{ marginTop: 2, flexShrink: 0 }} />
                <span className="font-body" style={{ fontSize: 14, color: COLORS.ink }}>{s}</span>
              </div>
            ))}
          </div>
          <div>
            <div className="font-mono" style={{ fontSize: 11, letterSpacing: "0.08em", color: COLORS.coral, marginBottom: 10 }}>
              WHAT'S COSTING YOU
            </div>
            {(result.weaknesses || []).map((w, i) => (
              <div key={i} style={{ display: "flex", gap: 8, marginBottom: 8, alignItems: "flex-start" }}>
                <XCircle size={15} color={COLORS.coral} style={{ marginTop: 2, flexShrink: 0 }} />
                <span className="font-body" style={{ fontSize: 14, color: COLORS.ink }}>{w}</span>
              </div>
            ))}
          </div>
        </div>

        {divider}

        <div style={{ marginBottom: 24 }}>
          <div className="font-mono" style={{ fontSize: 11, letterSpacing: "0.08em", color: COLORS.graphiteDark, marginBottom: 10 }}>
            KEYWORD SCAN
          </div>
          <div>
            {(result.matchedKeywords || []).map((k, i) => (
              <KeywordChip key={"m" + i} text={k} matched />
            ))}
            {(result.missingKeywords || []).map((k, i) => (
              <KeywordChip key={"x" + i} text={k} matched={false} />
            ))}
          </div>
        </div>

        {divider}

        <div>
          <div className="font-mono" style={{ fontSize: 11, letterSpacing: "0.08em", color: COLORS.graphiteDark, marginBottom: 14 }}>
            MARGIN NOTES
          </div>
          {(result.annotations || []).map((a, i) => (
            <AnnotationNote key={i} section={a.section} note={a.note} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
