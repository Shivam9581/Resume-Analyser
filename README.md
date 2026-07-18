# AI Resume Analyser — Free Edition

Same "editor marking up a draft" concept as the original project, but with
zero cost: no API key, no account, no server, no rate limit. Every check —
including PDF text extraction — runs as plain JavaScript in your browser.
Nothing you upload ever leaves your machine.

It trades the earlier version's LLM-written feedback for a transparent,
rule-based scoring engine — think of it as an ATS/recruiter checklist
turned into code, rather than an AI reading and reasoning about your resume.
That's a real tradeoff: the notes are less nuanced than Claude's, but the
whole thing is free forever.

---

## Folder structure

```
Resume-analyser/
├── index.html                  HTML shell Vite mounts the app into
├── package.json                 Dependencies & scripts
├── vite.config.js                Vite dev-server config (no backend/proxy)
├── .gitignore
├── README.md                    You are here
└── src/
    ├── main.jsx                   Entry point — mounts <App /> to the DOM
    ├── App.jsx                    Top-level state: resume text, job
    │                              description, PDF parsing state,
    │                              loading/error/result, layout
    ├── index.css                  Global styles, font imports, animations
    ├── theme.js                   Shared color palette & design tokens
    ├── components/
    │   ├── Header.jsx              Page title + eyebrow + subhead
    │   ├── InputPanel.jsx          Textareas, word count, PDF upload
    │   │                           button + drag-and-drop zone, Analyze
    │   │                           button, scan-line loading animation
    │   ├── ErrorBanner.jsx         Inline error message (edge cases only)
    │   ├── ResultsPanel.jsx        Assembles the full results view
    │   ├── ScoreStamp.jsx          Circular "rubber stamp" gauge (0-100)
    │   ├── KeywordChip.jsx         One matched/missing keyword pill
    │   └── AnnotationNote.jsx      One rotated margin-note comment
    ├── services/
    │   └── analyzeResumeLocal.js   THE ENGINE — combines every heuristic
    │                               check below into scores + feedback
    ├── utils/
    │   ├── textAnalysis.js         Pure helper functions the engine calls
    │   │                           (word count, regex checks, keyword
    │   │                           extraction/matching)
    │   └── pdfParser.js            Extracts plain text from an uploaded
    │                               PDF using pdfjs-dist, entirely client-side
    └── data/
        └── keywordBank.js          Static reference lists: stopwords, a
                                     ~150-term skill bank, action verbs,
                                     weak phrases, expected section headers
```

---

## PDF upload — how it works

1. In **`InputPanel.jsx`**, the user either clicks "Upload PDF" (a hidden
   `<input type="file">`) or drags a `.pdf` directly onto the resume
   textarea. Both paths call the same `onPdfFile(file)` handler passed
   down from `App.jsx`.
2. **`App.jsx`**'s `handlePdfFile` sets a `parsingPdf` loading flag, then
   calls **`utils/pdfParser.js`**.
3. `pdfParser.js` uses `pdfjs-dist` — the same engine behind Firefox's
   built-in PDF viewer — to open the file and walk every page's text
   content. It reconstructs rough line breaks by comparing each text
   fragment's vertical position (pdf.js otherwise returns one flat stream
   with no newlines, which would break the bullet-point and section
   detection the scoring engine relies on).
4. The extracted text is dropped straight into the same `resumeText` state
   the textarea uses — from that point on, a PDF-sourced resume is
   indistinguishable from a pasted one to the rest of the app.
5. If the PDF has no selectable text (a scanned image with no text layer)
   or is password-protected, `pdfParser.js` throws a specific error, which
   `InputPanel.jsx` displays under the upload button so you know to paste
   the text manually instead.

Everything happens in-memory in the browser tab — the PDF bytes are never
sent anywhere, which is part of why this stays free and doesn't need a
server.

---

## How the scoring actually works

There's no model here — just checks against the resume text. Knowing the
rules means you can trust (and argue with) every number it gives you.

**`textAnalysis.js`** provides the raw signals:
- `wordCount` — total words
- `hasEmail` / `hasPhone` / `hasProfileLink` — regex checks for contact info
- `findSectionsPresent` — which of Summary/Experience/Education/Skills/etc.
  appear as their own line
- `countBulletLines` — lines starting with `•`, `-`, `*`, or a number
- `countActionVerbStarts` — bullet points that open with a strong verb
  (led, built, launched...) from `keywordBank.js`
- `countWeakPhrases` — occurrences of passive filler ("responsible for",
  "helped with"...)
- `countQuantified` — numbers, percentages, and dollar amounts found
- `extractCandidateKeywords` / `matchKeywords` — pulls likely skill terms
  out of a job description (or the resume itself, if no JD is given) and
  checks which ones appear in the resume

**`analyzeResumeLocal.js`** combines those into:
- **ATS score** — weighted sum of contact info, section coverage, resume
  length (250–900 words is the sweet spot), and bullet usage
- **Overall score** — weighted blend of keyword match rate, action-verb
  density, quantified-results density, and the ATS score, minus a small
  penalty for weak/passive phrasing
- **Strengths / weaknesses** — plain-language sentences generated from
  whichever checks passed or failed
- **Keyword scan** — matched vs. missing terms from the job description
  (or, without a JD, skills actually detected in the resume plus concrete
  gaps like "no quantified results" / "no Skills section")
- **Margin notes** — one comment per section (Contact Info, Skills,
  Experience, Impact, Formatting, and Keyword Match when a JD is given),
  each derived directly from the checks above

None of this calls out to the internet — you could disconnect Wi-Fi and it
would still work exactly the same (PDF parsing included).

---

## Running it locally

```bash
npm install
npm run dev
```

Open the printed `localhost` URL. Paste a resume or drop in a PDF,
optionally paste a job description, and click "Mark Up My Resume."

To build a static, deployable version:

```bash
npm run build
```

This outputs a `dist/` folder you can host anywhere that serves static
files (GitHub Pages, Netlify, Vercel, S3, or just opening `index.html`
directly) — no server or environment variables required.

---

## Honest limitations

- It's pattern-matching, not comprehension. It won't understand nuance the
  way a person (or an LLM) would — e.g. it can't tell a *great* sentence
  from a *mediocre* one if both happen to start with an action verb.
- The keyword bank is broad but not exhaustive; niche or emerging skills
  may not be recognized unless they also appear verbatim in the job
  description.
- Section detection depends on resumes using conventional headers
  ("Experience", "Skills", etc.) on their own line.
- PDF support only works on PDFs with a real text layer. Scanned resumes
  (photographed or image-based PDFs) have no extractable text — you'll get
  a clear error telling you to paste the text instead of a silent failure.
- Multi-column PDF layouts (some designer resume templates) can extract
  text in a slightly scrambled reading order, since pdf.js reads by
  position rather than by visual column. A single-column, ATS-style PDF
  layout will always extract most cleanly — which, not coincidentally, is
  also the layout real ATS systems parse best.


