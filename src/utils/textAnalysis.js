
// export function hasProfileLink(text) {
//   return /(linkedin\.com|github\.com|behance\.net|dribbble\.com|https?:\/\/)/i.test(text);
// }

// export function findSectionsPresent(text) {
//   const lines = text.split(/\n/).map((l) => l.trim().toLowerCase());
//   const present = new Set();
//   SECTION_HEADERS.forEach((header) => {
//     if (lines.some((line) => line === header || line.startsWith(header + ":") || line === header.toUpperCase().toLowerCase())) {
//       present.add(header);
//     }
//   });
//    SECTION_HEADERS.forEach((header) => {
//     if (present.has(header)) return;
//     const re = new RegExp(`^\\s*${escapeRegex(header)}\\s*$`, "im");
//     if (re.test(text)) present.add(header);
//   });
//   return Array.from(present);
// }

// export function countBulletLines(text) {
//   const lines = text.split(/\n/);
//   return lines.filter((l) => /^\s*([•*\-–]|\d+[.)])\s+/.test(l)).length;
// }

// export function countActionVerbStarts(text) {
//   const lines = text
//     .split(/\n/)
//     .map((l) => l.replace(/^\s*([•*\-–]|\d+[.)])\s+/, "").trim())
//     .filter(Boolean);
//   let count = 0;
//   lines.forEach((line) => {
//     const firstWord = line.split(/\s+/)[0]?.toLowerCase().replace(/[^a-z]/g, "");
//     if (firstWord && ACTION_VERBS.has(firstWord)) count += 1;
//   });
//   return count;
// }

// export function countWeakPhrases(text) {
//   const lower = text.toLowerCase();
//   return WEAK_PHRASES.reduce((sum, phrase) => sum + (lower.split(phrase).length - 1), 0);
// }

// export function countQuantified(text) {
//   const matches = text.match(/\$\d[\d,.]*[kKmMbB]?|\b\d+(\.\d+)?%|\b\d{1,3}(,\d{3})+\b|\b\d+\+\b|\b\d{2,}\b/g);
//   return matches ? matches.length : 0;
// }

// export function extractCandidateKeywords(text, max = 18) {
//   const lower = text.toLowerCase();
//   const found = new Set();

//   SKILL_BANK.forEach((skill) => {
//     const re = new RegExp(`\\b${escapeRegex(skill)}\\b`, "i");
//     if (re.test(lower)) found.add(skill);
//   });

//   const words = lower.replace(/[^a-z0-9+#./ ]/g, " ").split(/\s+/).filter(Boolean);
//   const freq = {};
//   words.forEach((w) => {
//     if (w.length >= 4 && !STOPWORDS.has(w)) freq[w] = (freq[w] || 0) + 1;
//   });
//   const byFrequency = Object.entries(freq)
//     .sort((a, b) => b[1] - a[1])
//     .map(([w]) => w);

//   byFrequency.forEach((w) => {
//     if (found.size < max) found.add(w);
//   });

//   return Array.from(found).slice(0, max);
// }

// export function matchKeywords(keywords, resumeText) {
//   const lower = resumeText.toLowerCase();
//   const matched = [];
//   const missing = [];
//   keywords.forEach((kw) => {
//     const re = new RegExp(`\\b${escapeRegex(kw.toLowerCase())}\\b`, "i");
//     if (re.test(lower)) matched.push(kw);
//     else missing.push(kw);
//   });
//   return { matched, missing };
// }



import { STOPWORDS, SKILL_BANK, ACTION_VERBS, WEAK_PHRASES, SECTION_HEADERS } from "../data/keywordBank.js";

function escapeRegex(str) {
  const specialChars = ".*+?^${}()|[]\\";
  let result = "";
  for (let i = 0; i < str.length; i++) {
    const char = str[i];
    if (specialChars.includes(char)) {
      result += "\\" + char;
    } else {
      result += char;
    }
  }
  return result;
}

export function wordCount(text) {
  const trimmed = text.trim();
  if (trimmed === "") {
    return 0;
  }
  const words = trimmed.split(/\s+/);
  return words.length;
}

export function hasEmail(text) {
  const emailPattern = /[\w.+-]+@[\w-]+\.[a-z]{2,}/i;
  return emailPattern.test(text);
}

export function hasPhone(text) {
  const phonePattern = /(\+?\d{1,3}[\s.-]?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}/;
  return phonePattern.test(text);
}

export function hasProfileLink(text) {
  const linkPattern = /(linkedin\.com|github\.com|behance\.net|dribbble\.com|https?:\/\/)/i;
  return linkPattern.test(text);
}

export function findSectionsPresent(text) {
  const found = [];

  for (const header of SECTION_HEADERS) {
    const pattern = new RegExp("^\\s*" + escapeRegex(header) + "\\s*:?\\s*$", "im");
    if (pattern.test(text)) {
      found.push(header);
    }
  }

  return found;
}

export function countBulletLines(text) {
  const lines = text.split("\n");
  const bulletPattern = /^\s*([•*\-–]|\d+[.)])\s+/;

  let count = 0;
  for (const line of lines) {
    if (bulletPattern.test(line)) {
      count++;
    }
  }
  return count;
}

export function countActionVerbStarts(text) {
  const lines = text.split("\n");
  const bulletPattern = /^\s*([•*\-–]|\d+[.)])\s+/;

  let count = 0;
  for (const rawLine of lines) {
    const line = rawLine.replace(bulletPattern, "").trim();
    if (line === "") {
      continue;
    }

    const firstWordRaw = line.split(/\s+/)[0];
    const firstWord = firstWordRaw.toLowerCase().replace(/[^a-z]/g, "");

    if (ACTION_VERBS.has(firstWord)) {
      count++;
    }
  }
  return count;
}

export function countWeakPhrases(text) {
  const lowerText = text.toLowerCase();
  let count = 0;

  for (const phrase of WEAK_PHRASES) {
    let searchFrom = 0;
    let foundAt = lowerText.indexOf(phrase, searchFrom);

    while (foundAt !== -1) {
      count++;
      searchFrom = foundAt + phrase.length;
      foundAt = lowerText.indexOf(phrase, searchFrom);
    }
  }

  return count;
}

export function countQuantified(text) {
  const quantifiedPattern =
    /\$\d[\d,.]*[kKmMbB]?|\b\d+(\.\d+)?%|\b\d{1,3}(,\d{3})+\b|\b\d+\+\b|\b\d{2,}\b/g;

  const matches = text.match(quantifiedPattern);
  return matches ? matches.length : 0;
}

export function extractCandidateKeywords(text, max = 18) {
  const lowerText = text.toLowerCase();
  const found = [];

  for (const skill of SKILL_BANK) {
    const pattern = new RegExp("\\b" + escapeRegex(skill) + "\\b", "i");
    if (pattern.test(lowerText) && !found.includes(skill)) {
      found.push(skill);
    }
  }

  const cleanedText = lowerText.replace(/[^a-z0-9+#./ ]/g, " ");
  const words = cleanedText.split(/\s+/).filter((w) => w !== "");

  const wordCounts = {};
  for (const word of words) {
    if (word.length >= 4 && !STOPWORDS.has(word)) {
      wordCounts[word] = (wordCounts[word] || 0) + 1;
    }
  }

  const sortedWords = Object.keys(wordCounts).sort((a, b) => wordCounts[b] - wordCounts[a]);

  for (const word of sortedWords) {
    if (found.length >= max) {
      break;
    }
    if (!found.includes(word)) {
      found.push(word);
    }
  }

  return found.slice(0, max);
}

export function matchKeywords(keywords, resumeText) {
  const lowerResume = resumeText.toLowerCase();
  const matched = [];
  const missing = [];

  for (const keyword of keywords) {
    const pattern = new RegExp("\\b" + escapeRegex(keyword.toLowerCase()) + "\\b", "i");
    if (pattern.test(lowerResume)) {
      matched.push(keyword);
    } else {
      missing.push(keyword);
    }
  }

  return { matched, missing };
}
