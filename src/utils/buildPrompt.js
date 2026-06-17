export function buildPrompt({
  platform,
  jobTitle,
  companyName,
  location,
  category,
  jobType,
  minExperience,
  maxExperience,
  minSalary,
  maxSalary,
  openings,
  skills,
  description,
  targetKeywords,
}) {
  const platformName = platform === "workindia" ? "WorkIndia" : "Apna";
  const skillsText = skills?.length ? skills.join(", ") : "Not specified";
  const keywordsText = targetKeywords?.length ? targetKeywords.join(", ") : "";

  return `Generate a fully SEO-optimized job post for ${platformName} platform.

JOB DETAILS:
- Job Title: ${jobTitle || "Not specified"}
- Company: ${companyName || "Not specified"}
- Location: ${location || "Not specified"}
- Category: ${category || "Not specified"}
- Job Type: ${jobType || "Not specified"}
- Experience Required: ${minExperience || 0} - ${maxExperience || 0} years
- Salary: ₹${minSalary || 0} - ₹${maxSalary || 0} per month
- Openings: ${openings || 1}
- Skills Required: ${skillsText}
- Target Keywords: ${keywordsText}

ADDITIONAL DESCRIPTION:
${description || "Not specified"}

REQUIREMENTS FOR THE JOB POST:
1. Generate an SEO-optimized job title (1 line)
2. Company overview (2-3 lines)
3. Job description with responsibilities (bullet points)
4. Skills & qualifications required
5. Salary & benefits details
6. Walk-in / interview details if applicable
7. About company section
8. How to apply section

${platformName === "WorkIndia" ? `WORKINDIA-SPECIFIC:
- Keep the title short (3-8 words)
- Use Hindi/English mix where natural
- Focus on blue-collar and semi-skilled language
- Mention "No Experience Needed" if applicable for freshers
- Add walk-in interview details prominently` : `APNA-SPECIFIC:
- Write a detailed job description for better ranking
- Include company culture and growth path
- Mention specific shift timings
- Highlight training and certification
- Use professional tone`}

OUTPUT FORMAT:
Return a JSON object with these keys:
{
  "title": "SEO-optimized job title",
  "companyOverview": "brief company intro",
  "description": "job description with responsibilities",
  "requirements": "skills and qualifications",
  "salaryBenefits": "salary and benefits details",
  "walkInDetails": "walk-in or interview info",
  "aboutCompany": "about the company",
  "howToApply": "application instructions",
  "seoScore": 85,
  "seoKeywords": ["keyword1", "keyword2", ...],
  "titleVariants": ["Variant 1", "Variant 2", "Variant 3", "Variant 4", "Variant 5"]
}`;
}
