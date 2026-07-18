import React, { useRef, useState } from "react";
import { COLORS } from "./theme.js";
import { analyzeResumeLocal } from "./services/analyzeResumeLocal.js";
import { extractTextFromPdf } from "./utils/pdfParser.js";
import Header from "./components/Header.jsx";
import InputPanel from "./components/InputPanel.jsx";
import ErrorBanner from "./components/ErrorBanner.jsx";
import ResultsPanel from "./components/ResultsPanel.jsx";

export default function App() {
  const [resumeText, setResumeText] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);
  const resultRef = useRef(null);

  const [parsingPdf, setParsingPdf] = useState(false);
  const [pdfFileName, setPdfFileName] = useState(null);
  const [pdfError, setPdfError] = useState(null);

  const canAnalyze = resumeText.trim().length > 40 && !loading && !parsingPdf;

  const handlePdfFile = async (file, immediateError) => {
    if (immediateError) {
      setPdfError(immediateError);
      return;
    }
    if (!file) return;

    setParsingPdf(true);
    setPdfError(null);
    setPdfFileName(null);
    try {
      const text = await extractTextFromPdf(file);
      setResumeText(text);
      setPdfFileName(file.name);
    } catch (e) {
      setPdfError(e.message || "Couldn't read that PDF — try pasting the text instead.");
    } finally {
      setParsingPdf(false);
    }
  };

  const handleAnalyze = () => {
    setLoading(true);
    setError(null);
    setResult(null);
    setTimeout(() => {
      try {
        const parsed = analyzeResumeLocal(resumeText, jobDescription);
        setResult(parsed);
        setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
      } catch (e) {
        setError("Couldn't finish reading this draft — try trimming it and running again.");
      } finally {
        setLoading(false);
      }
    }, 550);
  };

  return (
    <div style={{ background: COLORS.ink, minHeight: "100vh", padding: "40px 20px" }}>
      <div style={{ maxWidth: 980, margin: "0 auto" }}>
        <Header />
        <InputPanel
          resumeText={resumeText}
          setResumeText={setResumeText}
          jobDescription={jobDescription}
          setJobDescription={setJobDescription}
          loading={loading}
          canAnalyze={canAnalyze}
          onAnalyze={handleAnalyze}
          onPdfFile={handlePdfFile}
          parsingPdf={parsingPdf}
          pdfFileName={pdfFileName}
          pdfError={pdfError}/>
        <ErrorBanner message={error} />
        {result && <ResultsPanel result={result} resultRef={resultRef} />}
      </div>
    </div>
  );
}

