export function parseResponse(text) {
  try {
    const parsed = JSON.parse(text);
    if (parsed.title || parsed.jdAnalysis) return fillDefaults(parsed);
  } catch {}

  const jsonMatch = text.match(/\{[\s\S]*"title"[\s\S]*\}/);
  if (jsonMatch) {
    try {
      const parsed = JSON.parse(jsonMatch[0]);
      if (parsed.title || parsed.jdAnalysis) return fillDefaults(parsed);
    } catch {}
  }

  const jsonMatch2 = text.match(/\{[\s\S]*"jdAnalysis"[\s\S]*\}/);
  if (jsonMatch2) {
    try {
      const parsed = JSON.parse(jsonMatch2[0]);
      if (parsed.jdAnalysis) return fillDefaults(parsed);
    } catch {}
  }

  return fillDefaults({
    title: extractSection(text, "SEO-optimized job title", "Title", "SEO TITLE"),
    companyOverview: extractSection(text, "Company Overview", "Company overview"),
    description: extractSection(text, "Job Description", "Description", "Responsibilities"),
    requirements: extractSection(text, "Requirements", "Skills", "Qualifications"),
    salaryBenefits: extractSection(text, "Salary", "Benefits"),
    walkInDetails: extractSection(text, "Walk-in", "Interview"),
    aboutCompany: extractSection(text, "About Company"),
    howToApply: extractSection(text, "How to Apply"),
    seoScore: extractScore(text),
    seoKeywords: extractKeywords(text),
    titleVariants: extractTitleVariants(text),
    interviewQuestions: extractQuestions(text),
    whatsappMessage: extractSection(text, "WhatsApp"),
    hindiVersion: extractSection(text, "Hindi", "हिंदी"),
    applicationInsights: extractInsights(text),
    salaryBenchmark: extractBenchmark(text),
    competitorKeywords: extractCompetitorKeywords(text),
    targetAudience: extractSection(text, "Target", "ideal candidate"),
    freshersSection: extractSection(text, "Freshers", "fresher"),
    bestPostingTime: extractBestTime(text),
    applicationBoostScore: extractBoostScore(text),
    jdAnalysis: extractJdAnalysis(text),
  });
}

function fillDefaults(data) {
  return {
    title: data.title || "Job Opening",
    companyName: data.companyName || "",
    location: data.location || "",
    jdAnalysis: data.jdAnalysis || null,
    companyOverview: data.companyOverview || "",
    description: data.description || "",
    requirements: data.requirements || "",
    salaryBenefits: data.salaryBenefits || "",
    walkInDetails: data.walkInDetails || "",
    aboutCompany: data.aboutCompany || "",
    howToApply: data.howToApply || "",
    seoScore: data.seoScore || 75,
    seoKeywords: Array.isArray(data.seoKeywords) ? data.seoKeywords : [],
    titleVariants: Array.isArray(data.titleVariants) ? data.titleVariants : [],
    salaryBenchmark: data.salaryBenchmark || null,
    interviewQuestions: Array.isArray(data.interviewQuestions) ? data.interviewQuestions : [],
    whatsappMessage: data.whatsappMessage || "",
    hindiVersion: data.hindiVersion || "",
    applicationInsights: Array.isArray(data.applicationInsights) ? data.applicationInsights : [],
    competitorKeywords: Array.isArray(data.competitorKeywords) ? data.competitorKeywords : [],
    targetAudience: data.targetAudience || "",
    freshersSection: data.freshersSection || "",
    bestPostingTime: data.bestPostingTime || "",
    applicationBoostScore: data.applicationBoostScore || 0,
  };
}

function extractSection(text, ...names) {
  for (const name of names) {
    const regex = new RegExp(
      `(?:\\*\\*)?${name}(?:\\*\\*)?[\\s:]*\\n?([\\s\\S]*?)(?=\\n\\*\\*|\\n[A-Z]\\w*\\s*(?::|\\n)|$)`,
      "i"
    );
    const match = text.match(regex);
    if (match) return match[1].trim();
  }
  return "";
}

function extractScore(text) {
  const m = text.match(/seo[_\s]?score["\s:]*(\d+)/i);
  return m ? Math.min(100, parseInt(m[1])) : 75;
}

function extractBoostScore(text) {
  const m = text.match(/application[_\s]?boost[_\s]?score["\s:]*(\d+)/i);
  return m ? Math.min(100, parseInt(m[1])) : 0;
}

function extractKeywords(text) {
  const keywordMatch = text.match(/"seoKeywords"\s*:\s*\[([\s\S]*?)\]/i);
  if (keywordMatch) {
    try {
      return JSON.parse(`[${keywordMatch[1]}]`).slice(0, 25);
    } catch {}
  }
  const fallback = text.match(/(?:keywords?|seo\s*keywords?)[\s:]*\n?([^\n]+)/i);
  if (fallback) {
    return fallback[1].split(/[,;•\-|]+/).map(k => k.trim().replace(/^["'\s#]+|["'\s]+$/g, "")).filter(Boolean).slice(0, 25);
  }
  return [];
}

function extractTitleVariants(text) {
  const m = text.match(/"titleVariants"\s*:\s*\[([\s\S]*?)\]/i);
  if (m) {
    try {
      return JSON.parse(`[${m[1]}]`).slice(0, 6);
    } catch {}
  }
  const variantSection = text.match(
    /(?:title\s*variants?|alternative\s*titles?)[\s:]*(?:\n|$)([\s\S]*?)(?=\n\n|\n\*\*|\n[A-Z]|$)/i
  );
  if (variantSection) {
    return variantSection[1].split("\n").map(l => l.replace(/^[\d•\-*.]\s*/, "").trim()).filter(l => l.length > 3).slice(0, 6);
  }
  return [];
}

function extractQuestions(text) {
  const qs = [];
  const m = text.match(/"interviewQuestions"\s*:\s*\[([\s\S]*?)\]/i);
  if (m) {
    try {
      return JSON.parse(`[${m[1]}]`);
    } catch {}
  }
  const lines = text.split("\n");
  let inQs = false;
  for (const line of lines) {
    if (line.match(/interview\s*questions/i) && line.includes(":")) inQs = true;
    else if (inQs && line.match(/^\d+[\.\)]/) && line.length > 10) {
      qs.push({ type: "Question", question: line.replace(/^\d+[\.\)]\s*/, "").trim(), expectedAnswer: "" });
    }
    if (inQs && qs.length > 0 && line.match(/^[A-Z]/) && !line.match(/^\d+[\.\)]/) && line.length > 5) inQs = false;
  }
  return qs.slice(0, 15);
}

function extractInsights(text) {
  const m = text.match(/"applicationInsights"\s*:\s*\[([\s\S]*?)\]/i);
  if (m) {
    try {
      return JSON.parse(`[${m[1]}]`);
    } catch {}
  }
  const section = extractSection(text, "Application Insights", "Tips", "Boosting");
  if (section) {
    return section.split("\n").map(l => l.replace(/^[\d•\-*.""\s]+/, "").trim()).filter(l => l.length > 10).slice(0, 7);
  }
  return [];
}

function extractBenchmark(text) {
  const m = text.match(/"salaryBenchmark"\s*:\s*\{([\s\S]*?)\}/i);
  if (m) {
    try {
      return JSON.parse(`{${m[1]}}`);
    } catch {}
  }
  return null;
}

function extractCompetitorKeywords(text) {
  const m = text.match(/"competitorKeywords"\s*:\s*\[([\s\S]*?)\]/i);
  if (m) {
    try {
      return JSON.parse(`[${m[1]}]`);
    } catch {}
  }
  return [];
}

function extractBestTime(text) {
  const m = text.match(/"bestPostingTime"\s*:\s*"([^"]+)"/i);
  if (m) return m[1];
  return extractSection(text, "Best Time", "Posting Time");
}

function extractJdAnalysis(text) {
  const m = text.match(/"jdAnalysis"\s*:\s*\{([\s\S]*?)\}/i);
  if (m) {
    try {
      return JSON.parse(`{${m[1]}}`);
    } catch {}
  }
  return null;
}
