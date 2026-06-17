export function parseResponse(text) {
  try {
    const parsed = JSON.parse(text);
    if (parsed.title) return parsed;
  } catch {}

  const jsonMatch = text.match(/\{[\s\S]*"title"[\s\S]*\}/);
  if (jsonMatch) {
    try {
      return JSON.parse(jsonMatch[0]);
    } catch {}
  }

  return {
    title: extractSection(text, "SEO-optimized job title", "Title"),
    companyOverview: extractSection(text, "Company Overview", "Company overview"),
    description: extractSection(text, "Job Description", "Description", "Responsibilities"),
    requirements: extractSection(text, "Requirements", "Skills", "Qualifications"),
    salaryBenefits: extractSection(text, "Salary", "Benefits"),
    walkInDetails: extractSection(text, "Walk-in", "Interview"),
    aboutCompany: extractSection(text, "About Company", "About the company"),
    howToApply: extractSection(text, "How to Apply", "How to apply"),
    seoScore: 78,
    seoKeywords: extractKeywords(text),
    titleVariants: extractTitleVariants(text),
  };
}

function extractSection(text, ...names) {
  for (const name of names) {
    const regex = new RegExp(
      `(?:\\*\\*)?${name}(?:\\*\\*)?[\\s:]*\\n?([\\s\\S]*?)(?=\\n\\*\\*|\\n[A-Z]|$)`,
      "i"
    );
    const match = text.match(regex);
    if (match) return match[1].trim();
  }
  return "";
}

function extractKeywords(text) {
  const keywords = [];
  const keywordMatch = text.match(
    /(?:seo\s*keywords?|keywords?)[\s:]*\n?([^\n]+)/i
  );
  if (keywordMatch) {
    keywords.push(
      ...keywordMatch[1]
        .split(/[,;•\-|]+/)
        .map((k) => k.trim().replace(/^#/, ""))
        .filter(Boolean)
    );
  }
  return keywords.length ? keywords : [];
}

function extractTitleVariants(text) {
  const variants = [];
  const variantSection = text.match(
    /(?:title\s*variants?|variants?|alternative\s*titles?)[\s:]*(?:\n|$)([\s\S]*?)(?=\n\n|\n\*\*|\n[A-Z]|$)/i
  );
  if (variantSection) {
    const lines = variantSection[1]
      .split("\n")
      .map((l) => l.replace(/^[\d•\-*.]\s*/, "").trim())
      .filter((l) => l.length > 3);
    variants.push(...lines.slice(0, 5));
  }
  return variants.length ? variants : [];
}
