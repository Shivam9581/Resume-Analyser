import React, { useRef, useState } from "react";
import { FileText, ClipboardList, Sparkles, Loader2, Upload, FileCheck2 } from "lucide-react";
import { COLORS } from "../theme.js";

const textareaStyle = {
  width: "100%",
  height: 200,
  resize: "vertical",
  padding: 12,
  borderRadius: 4,
  border: `1px solid ${COLORS.paperEdge}`,
  background: "#FFFDF8",
  color: COLORS.ink,
  fontSize: 13.5,
  lineHeight: 1.5,
  outline: "none",
};

export default function InputPanel({
  resumeText,
  setResumeText,
  jobDescription,
  setJobDescription,
  loading,
  canAnalyze,
  onAnalyze,
  onPdfFile,
  parsingPdf,
  pdfFileName,
  pdfError,
}) {
  const fileInputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const wordCount = resumeText.trim() ? resumeText.trim().split(/\s+/).length : 0;

  const handleFile = (file) => {
    if (!file) return;
    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      onPdfFile(null, "That's not a PDF — drop a .pdf file, or just paste text below.");
      return;
    }
    onPdfFile(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    handleFile(e.dataTransfer.files?.[0]);
  };

  return (
    <div
      style={{
        background: COLORS.paper,
        borderRadius: 6,
        padding: 24,
        boxShadow: "0 12px 30px rgba(0,0,0,0.35)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {loading && (
        <div
          className="scan-line"
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            height: "18%",
            background:
              "linear-gradient(to bottom, rgba(62,124,116,0), rgba(62,124,116,0.18), rgba(62,124,116,0))",
            animation: "scanline 1.6s linear infinite",
            pointerEvents: "none",
          }}
        />
      )}

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
            <label
              className="font-mono"
              style={{
                fontSize: 11,
                letterSpacing: "0.08em",
                color: COLORS.graphiteDark,
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <FileText size={13} /> RESUME TEXT
            </label>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={parsingPdf}
              className="font-mono"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 5,
                fontSize: 10.5,
                letterSpacing: "0.05em",
                padding: "5px 9px",
                borderRadius: 3,
                border: `1px solid ${COLORS.teal}`,
                background: "transparent",
                color: COLORS.teal,
                cursor: parsingPdf ? "wait" : "pointer",
              }}
            >
              {parsingPdf ? <Loader2 size={12} className="spin" /> : <Upload size={12} />}
              {parsingPdf ? "READING PDF…" : "UPLOAD PDF"}
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,application/pdf"
              style={{ display: "none" }}
              onChange={(e) => {
                handleFile(e.target.files?.[0]);
                e.target.value = "";
              }}
            />
          </div>

          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            style={{
              position: "relative",
              borderRadius: 4,
              border: isDragging ? `1.5px dashed ${COLORS.teal}` : "1.5px dashed transparent",
              transition: "border-color 0.15s",
            }}
          >
            <textarea
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              placeholder="Paste resume text here, or drop a PDF onto this box..."
              className="font-body"
              style={textareaStyle}
            />
            {isDragging && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "rgba(62,124,116,0.10)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  pointerEvents: "none",
                  borderRadius: 4,
                }}
              >
                <span className="font-mono" style={{ fontSize: 12, color: COLORS.teal, letterSpacing: "0.05em" }}>
                  DROP PDF TO EXTRACT TEXT
                </span>
              </div>
            )}
          </div>

          {pdfFileName && !pdfError && (
            <div
              className="font-mono"
              style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, color: COLORS.teal, marginTop: 6 }}
            >
              <FileCheck2 size={12} /> Loaded from {pdfFileName}
            </div>
          )}
          {pdfError && (
            <div className="font-mono" style={{ fontSize: 11, color: COLORS.coral, marginTop: 6 }}>
              {pdfError}
            </div>
          )}
        </div>

        <div>
          <label
            className="font-mono"
            style={{
              fontSize: 11,
              letterSpacing: "0.08em",
              color: COLORS.graphiteDark,
              display: "flex",
              alignItems: "center",
              gap: 6,
              marginBottom: 8,
            }}
          >
            <ClipboardList size={13} /> JOB DESCRIPTION (OPTIONAL)
          </label>
          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste a job description to score the keyword match against it..."
            className="font-body"
            style={textareaStyle}
          />
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 18 }}>
        <div className="font-mono" style={{ fontSize: 11, color: COLORS.graphiteDark }}>
          {wordCount > 0 ? `${wordCount} words` : "Minimum ~40 characters to submit"}
        </div>
        <button
          onClick={onAnalyze}
          disabled={!canAnalyze}
          className="font-mono"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "11px 20px",
            borderRadius: 4,
            border: "none",
            cursor: canAnalyze ? "pointer" : "not-allowed",
            background: canAnalyze ? COLORS.ink : COLORS.graphite,
            color: COLORS.paper,
            fontSize: 12.5,
            letterSpacing: "0.05em",
            opacity: canAnalyze ? 1 : 0.6,
            transition: "opacity 0.2s",
          }}
        >
          {loading ? <Loader2 size={15} className="spin" /> : <Sparkles size={15} />}
          {loading ? "READING DRAFT…" : "MARK UP MY RESUME"}
        </button>
      </div>
    </div>
  );
}
