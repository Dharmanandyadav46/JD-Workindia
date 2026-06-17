export function buildPrompt({ jdText, platform, companyName, location }) {
  const platformName = platform === "workindia" ? "WorkIndia" : "Apna";
  const platformUpper = platform.toUpperCase();

  return `You are the world's best BPO recruitment AI. Your single goal: MAXIMIZE APPLICATIONS for this job post.

You have been hired by an HR executive. They pasted a raw job description below. Your job is to do ALL the research and generate a complete, ready-to-publish package optimized for ${platformName}.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
RAW JOB DESCRIPTION (paste input)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

${jdText || "(not provided)"}

${companyName ? `\nCompany name hint: ${companyName}` : ""}
${location ? `\nLocation hint: ${location}` : ""}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${platformUpper}-SPECIFIC RULES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

${
  platform === "workindia"
    ? `WORKINDIA RULES:
- Title: 3-8 words max, mention salary if possible
- Language: Hinglish (Hindi + English mix) for wider reach
- Focus: Blue-collar, semi-skilled, fresher-friendly
- MUST include: "Walk-in" or "Immediate joining" when relevant
- Tone: Direct, urgent, simple vocabulary
- Salary range MUST be prominent
- "No Experience Needed" converts well`
    : `APNA RULES:
- Title: 5-10 words, professional but approachable
- Language: Professional English with some Hindi keywords
- Focus: Career growth, learning, stability
- MUST include: Company culture, shift timings, training
- Tone: Professional yet warm
- Detailed JD ranks higher on Apna
- Highlight growth path and certifications`
}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
DEEP RESEARCH YOU MUST PERFORM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For EVERY job description, research and output ALL of the following:

1. **JD ANALYSIS** — Extract cleanly: job title, company, location, experience needed, salary range, skills, education, openings, shift timings.

2. **SEO TITLE** — One perfect title for ${platformName} that will rank in top results.

3. **TITLE VARIANTS** — 5 more alternative titles optimized for different search intents (fresher, experienced, salary-focused, location-focused, urgent).

4. **FULL JOB POST** — Complete platform-optimized job post with sections: Company Overview, Job Description (bullet points), Key Responsibilities, Requirements, Salary & Benefits, Walk-in/Interview Details, About Company, How to Apply.

5. **SEO KEYWORDS** — 25 high-intent keywords candidates search for on ${platformName}. Include: role-based, location-based, salary-based, urgency-based, skill-based.

6. **SALARY BENCHMARK** — Research and suggest the optimal salary range for this role+city combination to maximize applications. Include: what competitors offer, minimum attractive salary, ideal range. Also suggest one unique benefit that costs nothing (e.g., "certificate", "flexible shifts", "monthly incentives").

7. **INTERVIEW QUESTIONS** — Generate 15 questions (mix of Hindi and English): 5 HR screening, 5 skill/role-specific, 5 behavioral. Each with expected good answer.

8. **WHATSAPP MESSAGE** — Ready-to-copy WhatsApp message in Hinglish that recruiter can send to candidates. Include emojis, salary highlight, call-to-action.

9. **HINDI VERSION** — Complete job post translated to Hindi (Devanagari script) for Hindi-speaking candidates.

10. **APPLICATION INSIGHTS** — 5 specific, actionable tips to increase applications for THIS specific job post. Not generic tips — specific to the role and location. Include: best day/time to post, what to highlight in the first line, which channel converts best for this role.

11. **TARGET AUDIENCE** — Who exactly should apply? Describe the ideal candidate in 3 lines.

12. **COMPETITOR KEYWORDS** — 10 keywords or phrases that competitors use for similar roles that you should include.

13. **FRESHERS SECTION** — If applicable, a special "Freshers Welcome" section that reduces hesitation for first-time job seekers.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
OUTPUT FORMAT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Return ONLY a valid JSON object with this EXACT structure. No markdown, no code blocks, no explanation.

{
  "title": "SEO-optimized job title for ${platformName}",
  "companyName": "extracted company name",
  "location": "extracted location",
  "jdAnalysis": {
    "role": "extracted role",
    "experience": "experience range",
    "salary": "salary range",
    "skills": ["skill1", "skill2"],
    "education": "education required",
    "openings": "number of openings",
    "shiftTimings": "shift details"
  },
  "companyOverview": "2-3 line company intro",
  "description": "Complete job description with bullet points of responsibilities",
  "requirements": "Skills and qualifications needed",
  "salaryBenefits": "Salary range + benefits + unique perks",
  "walkInDetails": "Walk-in or interview process details, or 'Not specified'",
  "aboutCompany": "About the company section",
  "howToApply": "How to apply instructions",
  "seoScore": 85,
  "seoKeywords": ["keyword1", ...],
  "titleVariants": ["Variant 1", ...],
  "salaryBenchmark": {
    "optimalRange": "₹X - ₹Y per month",
    "competitorOffers": "what competitors pay",
    "minimumAttractive": "minimum salary that attracts candidates",
    "uniquePerk": "one low-cost unique benefit"
  },
  "interviewQuestions": [
    {"type": "HR Screening", "question": "?", "expectedAnswer": "..."},
    {"type": "HR Screening", "question": "?", "expectedAnswer": "..."},
    {"type": "Skill/Role", "question": "?", "expectedAnswer": "..."},
    {"type": "Behavioral", "question": "?", "expectedAnswer": "..."}
  ],
  "whatsappMessage": "Full WhatsApp message in Hinglish with emojis",
  "hindiVersion": "पूरा जॉब पोस्ट हिंदी में",
  "applicationInsights": [
    "Tip 1 specific to this job...",
    "Tip 2 specific to this job..."
  ],
  "targetAudience": "Description of ideal candidate (3 lines)",
  "competitorKeywords": ["keyword1", "keyword2"],
  "freshersSection": "Freshers welcome section if applicable, or empty string",
  "bestPostingTime": "Best day and time to post this job",
  "applicationBoostScore": 92
}`;
}
