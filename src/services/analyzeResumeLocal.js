import {
  wordCount,
  hasEmail,
  hasPhone,
  hasProfileLink,
  findSectionsPresent,
  countBulletLines,
  countActionVerbStarts,
  countWeakPhrases,
  countQuantified,
  extractCandidateKeywords,
  matchKeywords,
} from "../utils/textAnalysis.js";

function clamp(n, min = 0, max = 100) {
  return Math.max(min, Math.min(max, Math.round(n)));
}

export function analyzeResumeLocal(resumeText, jobDescription) {
  const words = wordCount(resumeText);
  const emailFound = hasEmail(resumeText);
  const phoneFound = hasPhone(resumeText);
  const linkFound = hasProfileLink(resumeText);
  const sections = findSectionsPresent(resumeText);
  const bulletCount = countBulletLines(resumeText);
  const actionVerbCount = countActionVerbStarts(resumeText);
  const weakPhraseCount = countWeakPhrases(resumeText);
  const quantifiedCount = countQuantified(resumeText);
  const hasJD = Boolean(jobDescription && jobDescription.trim());

  let matchedKeywords = [];
  let missingKeywords = [];

  if (hasJD) {
    const candidates = extractCandidateKeywords(jobDescription, 18);
    const { matched, missing } = matchKeywords(candidates, resumeText);
    matchedKeywords = matched.slice(0, 10);
    missingKeywords = missing.slice(0, 10);
  } else {
    matchedKeywords = extractCandidateKeywords(resumeText, 18).filter((k) => /[a-z]/i.test(k)).slice(0, 10);
    missingKeywords = [];
    if (quantifiedCount === 0) missingKeywords.push("quantified results (numbers/%)");
    if (!linkFound) missingKeywords.push("LinkedIn or portfolio link");
    if (!sections.includes("skills")) missingKeywords.push("dedicated Skills section");
    if (!sections.includes("summary") && !sections.includes("objective")) missingKeywords.push("summary/objective line");
    if (bulletCount < 3) missingKeywords.push("bulleted achievements");
  }

  const keywordRatio = hasJD
    ? matchedKeywords.length / Math.max(1, matchedKeywords.length + missingKeywords.length)
    : Math.min(1, matchedKeywords.length / 8);

  const keywordScore = keywordRatio * 100;
  const actionVerbScore = Math.min(100, actionVerbCount * 14);
  const quantifiedScore = Math.min(100, quantifiedCount * 16);

  let atsScore = 0;
  atsScore += emailFound ? 15 : 0;
  atsScore += phoneFound ? 10 : 0;
  atsScore += linkFound ? 10 : 0;
  atsScore += Math.min(25, (sections.length / 4) * 25);
  atsScore += words >= 250 && words <= 900 ? 20 : Math.max(0, 20 - Math.abs(575 - words) / 40);
  atsScore += Math.min(20, bulletCount * 3);
  atsScore = clamp(atsScore);

  const weakPenalty = Math.min(25, weakPhraseCount * 8);

  const overallScore = clamp(
    0.3 * keywordScore + 0.25 * actionVerbScore + 0.2 * quantifiedScore + 0.25 * atsScore - weakPenalty
  );

  const strengths = [];
  const weaknesses = [];

  if (actionVerbCount >= 4) strengths.push(`Opens ${actionVerbCount} bullet points with strong action verbs`);
  else weaknesses.push("Few bullet points open with a strong action verb (led, built, drove...)");

  if (quantifiedCount >= 3) strengths.push(`Backs up ${quantifiedCount} points with numbers or percentages`);
  else weaknesses.push("Light on quantified results — numbers make impact concrete");

  if (sections.length >= 4) strengths.push("Core sections (Experience, Education, Skills...) are all present");
  else weaknesses.push("Missing one or more core sections a reader expects (Skills, Summary, Education)");

  if (emailFound && phoneFound) strengths.push("Contact details are easy to find");
  else weaknesses.push("Contact info (email/phone) isn't clearly present");

  if (bulletCount >= 5) strengths.push("Uses bullet points consistently, which scans well for both humans and ATS");
  else weaknesses.push("Could use more bullet points instead of dense paragraphs");

  if (weakPhraseCount >= 3) weaknesses.push(`Leans on passive phrasing like "responsible for" ${weakPhraseCount} times`);

  if (words < 200) weaknesses.push(`At ${words} words, this reads thin — add more concrete detail`);
  if (words > 1000) weaknesses.push(`At ${words} words, this runs long for most ATS/recruiter skims`);

  const annotations = [];

  annotations.push({
    section: "Contact Info",
    note:
      emailFound && phoneFound && linkFound
        ? "Email, phone, and a profile link are all present — nothing to fix here."
        : `Add ${[!emailFound && "an email", !phoneFound && "a phone number", !linkFound && "a LinkedIn/portfolio link"].filter(Boolean).join(" and ")} near the top.`,
  });

  annotations.push({
    section: "Skills",
    note: sections.includes("skills")
      ? `Skills section found with ${matchedKeywords.length} recognizable keyword${matchedKeywords.length === 1 ? "" : "s"}.`
      : "No standalone Skills section detected — recruiters scan for this first.",
  });

  annotations.push({
    section: "Experience",
    note:
      actionVerbCount >= 4
        ? "Bullet points lead with ownership — good, keep that pattern consistent."
        : "Rewrite bullets to start with what you did, not what you were assigned.",
  });

  annotations.push({
    section: "Impact",
    note:
      quantifiedCount >= 3
        ? "Numbers are doing real work here — this is what separates you from a duties list."
        : "Add a number to at least three bullets: team size, % change, dollars, time saved.",
  });

  annotations.push({
    section: "Formatting",
    note:
      bulletCount >= 5 && words >= 250 && words <= 900
        ? "Length and structure sit in the ATS-friendly range."
        : `Aim for 400–800 words in clean bullet points — currently ${words} words, ${bulletCount} bullets.`,
  });

  if (hasJD) {
    annotations.push({
      section: "Keyword Match",
      note:
        matchedKeywords.length >= missingKeywords.length
          ? `Covers most of what this job description asks for (${matchedKeywords.length} matched terms).`
          : `Missing ${missingKeywords.length} terms the job description emphasizes — see the keyword scan below.`,
    });
  }

  const tier =
    overallScore >= 80
      ? "sharp and close to ATS-ready"
      : overallScore >= 60
      ? "solid, with a handful of fixable gaps"
      : overallScore >= 40
      ? "readable, but underselling itself"
      : "in rough shape and needs a real pass before it goes out";
  const topWeakness = weaknesses[0];
  const summary = `This draft reads as ${tier}.${topWeakness ? ` Biggest lever: ${topWeakness.toLowerCase()}.` : ""}`;

  return {
    overallScore,
    atsScore,
    summary,
    matchedKeywords,
    missingKeywords,
    strengths: strengths.slice(0, 5),
    weaknesses: weaknesses.slice(0, 5),
    annotations,
  };
}
