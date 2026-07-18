import * as pdfjsLib from "pdfjs-dist";
import pdfjsWorkerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorkerUrl;

const MAX_BYTES = 15 * 1024 * 1024; 

export async function extractTextFromPdf(file) {
  if (file.size > MAX_BYTES) {
    throw new Error("That PDF is larger than 15MB — try exporting a smaller version.");
  }

  const arrayBuffer = await file.arrayBuffer();
  let pdf;
  try {
    pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  } catch (err) {
    throw new Error("Couldn't open that PDF — it may be corrupted or password-protected.");
  }


  const pageTexts = [];
  for (let pageNo = 1; pageNo <= pdf.numPages; pageNo++) {
    const page = await pdf.getPage(pageNo);
    const content = await page.getTextContent();
    
    let pageText = "";
    let lastY = null;
    content.items.forEach((item) => {
      const y = item.transform?.[5];
      if (lastY !== null && y !== undefined && Math.abs(y - lastY) > 2) {
        pageText += "\n";
      } else if (pageText && !pageText.endsWith("\n")) {
        pageText += " ";
      }
      pageText += item.str;
      if (y !== undefined) lastY = y;
    });
    pageTexts.push(pageText.trim());
  }

  const fullText = pageTexts.join("\n\n").trim();

  if (fullText.length < 20) {
    throw new Error(
      "This PDF doesn't seem to have selectable text (likely a scanned image). Paste the resume text manually instead."
    );
  }

  return fullText;
}
