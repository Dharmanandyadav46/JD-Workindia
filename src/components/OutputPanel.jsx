import { useState, useCallback } from "react";
import ScoreCard from "./ScoreCard";
import Checklist from "./Checklist";
import TitleVariants from "./TitleVariants";
import WhatsAppMessage from "./WhatsAppMessage";
import JDAnalysisCard from "./JDAnalysisCard";
import SalaryBenchmark from "./SalaryBenchmark";
import InterviewQuestions from "./InterviewQuestions";
import ApplicationInsights from "./ApplicationInsights";
import HindiVersion from "./HindiVersion";
import { copyToClipboard } from "../utils/copyToClipboard";
import { downloadTxt } from "../utils/downloadTxt";
import { PLATFORM_GUIDE } from "../constants/defaultModels";

export default function OutputPanel({ result, platform, loading, error, onRetry }) {
  if (loading) return null;
  if (error) {
    return (
      <div className="rounded-xl border border-red-500/30 bg-red-500/5 p-6 text-center">
        <svg className="mx-auto mb-3 h-10 w-10 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
        </svg>
        <p className="mb-2 text-sm font-medium text-red-400">Generation Failed</p>
        <p className="mb-4 text-xs text-red-400/80">{error}</p>
        {onRetry && (
          <button onClick={onRetry} className="rounded-lg bg-red-500/20 px-4 py-2 text-xs font-medium text-red-400 transition-colors hover:bg-red-500/30">
            Try Again
          </button>
        )}
      </div>
    );
  }
  if (!result) return null;

  const platformInfo = PLATFORM_GUIDE[platform] || { label: platform, color: "accent-blue" };
  const fullText = buildFullText(result);
  const [activeTab, setActiveTab] = useState("post");
  const [copyLabel, setCopyLabel] = useState("Copy");

  const handleCopy = useCallback(async () => {
    const ok = await copyToClipboard(fullText);
    if (ok) {
      setCopyLabel("Copied!");
      setTimeout(() => setCopyLabel("Copy"), 2000);
    }
  }, [fullText]);

  const handleDownload = useCallback(() => {
    const safeTitle = (result.title || "job-post").replace(/[^a-z0-9]/gi, "-").toLowerCase().slice(0, 40);
    downloadTxt(`${safeTitle}-${platform}`, fullText);
  }, [fullText, result.title, platform]);

  const tabs = [
    { id: "post", label: "Job Post" },
    { id: "insights", label: "SEO & Insights" },
    { id: "interview", label: "Interview Kit" },
    { id: "hindi", label: "हिंदी" },
  ];

  const hasInsights = result.jdAnalysis || result.salaryBenchmark || result.applicationInsights?.length > 0 || result.competitorKeywords?.length > 0;
  const hasInterview = result.interviewQuestions?.length > 0 || result.whatsappMessage;
  const hasHindi = result.hindiVersion?.length > 10;

  return (
    <div className="space-y-4">
      {/* Title Banner */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-medium text-emerald-400">
            <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            Generated
          </span>
          <span className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-medium ${
            platform === "workindia"
              ? "bg-blue-500/10 text-[var(--accent-blue)]"
              : "bg-emerald-500/10 text-emerald-400"
          }`}>
            {platformInfo.label}
          </span>
          {result.applicationBoostScore > 0 && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-orange)]/10 px-2.5 py-0.5 text-[10px] font-medium text-[var(--accent-orange)]">
              🚀 Boost: {result.applicationBoostScore}%
            </span>
          )}
        </div>
        <h2 className="mt-2 text-lg font-bold leading-snug text-[var(--text-primary)]">
          {result.title || "Job Post Generated"}
        </h2>
        {result.companyName && (
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            {result.companyName}{result.location ? ` — ${result.location}` : ""}
          </p>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-2">
        <button onClick={handleCopy} className="flex items-center gap-2 rounded-lg border border-[var(--border)] px-4 py-2.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-orange)] hover:text-[var(--accent-orange)]">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
          </svg>
          {copyLabel}
        </button>
        <button onClick={handleDownload} className="flex items-center gap-2 rounded-lg border border-[var(--border)] px-4 py-2.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-orange)] hover:text-[var(--accent-orange)]">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Download .txt
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 rounded-lg border border-[var(--border)] bg-[var(--bg-card)] p-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 rounded-md px-3 py-2 text-xs font-medium transition-colors ${
              activeTab === tab.id
                ? "bg-[var(--accent-orange)] text-white"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            } ${!hasInsights && tab.id === "insights" ? "opacity-40" : ""} ${!hasInterview && tab.id === "interview" ? "opacity-40" : ""} ${!hasHindi && tab.id === "hindi" ? "opacity-40" : ""}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab: Job Post */}
      {activeTab === "post" && (
        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 sm:p-5">
          <div className="prose prose-invert max-w-none space-y-4 text-sm leading-relaxed text-[var(--text-primary)]">
            <Section title="Company Overview" icon="🏢">{result.companyOverview}</Section>
            <Section title="Job Description" icon="📋">{result.description}</Section>
            <Section title="Requirements" icon="🎯">{result.requirements}</Section>
            <Section title="Salary & Benefits" icon="💰">{result.salaryBenefits}</Section>
            <Section title="Walk-in / Interview Details" icon="📍">{result.walkInDetails || "Not specified"}</Section>
            {result.freshersSection && <Section title="Freshers Welcome" icon="🌟">{result.freshersSection}</Section>}
            <Section title="About Company" icon="🏭">{result.aboutCompany}</Section>
            <Section title="How to Apply" icon="📝">{result.howToApply}</Section>
          </div>
          {/* Raw text toggle */}
          <details className="mt-4">
            <summary className="cursor-pointer text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-secondary)]">
              Show Raw Text
            </summary>
            <pre className="mt-2 max-h-64 overflow-auto whitespace-pre-wrap break-words rounded-lg border border-[var(--border)]/50 bg-[var(--bg-primary)]/50 p-3 font-mono text-xs leading-relaxed text-[var(--text-secondary)]">
              {fullText}
            </pre>
          </details>
        </div>
      )}

      {/* Tab: SEO & Insights */}
      {activeTab === "insights" && (
        <div className="space-y-4">
          <ScoreCard score={result.seoScore || 0} />
          {result.seoKeywords?.length > 0 && (
            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 sm:p-5">
              <h3 className="mb-3 text-sm font-semibold text-[var(--text-primary)]">SEO Keywords</h3>
              <div className="flex flex-wrap gap-1.5">
                {result.seoKeywords.map((kw, i) => (
                  <span key={i} className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-400">#{kw}</span>
                ))}
              </div>
            </div>
          )}
          <JDAnalysisCard analysis={result.jdAnalysis} />
          <SalaryBenchmark data={result.salaryBenchmark} />
          <ApplicationInsights
            insights={result.applicationInsights}
            targetAudience={result.targetAudience}
            bestTime={result.bestPostingTime}
            boostScore={result.applicationBoostScore}
            competitorKeywords={result.competitorKeywords}
          />
          <TitleVariants titles={result.titleVariants} />
          <Checklist keywords={result.seoKeywords} platform={platform} />
        </div>
      )}

      {/* Tab: Interview Kit */}
      {activeTab === "interview" && (
        <div className="space-y-4">
          <InterviewQuestions questions={result.interviewQuestions} />
          {result.whatsappMessage && (
            <WhatsAppMessage jobPost={result} platform={platform} />
          )}
        </div>
      )}

      {/* Tab: Hindi */}
      {activeTab === "hindi" && (
        <HindiVersion text={result.hindiVersion} />
      )}
    </div>
  );
}

function Section({ title, icon, children }) {
  if (!children || children === "Not specified" || children === "") return null;
  return (
    <div>
      <h4 className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
        <span>{icon}</span>
        {title}
      </h4>
      <p className="whitespace-pre-wrap text-sm leading-relaxed text-[var(--text-primary)]">{children}</p>
    </div>
  );
}

function buildFullText(result) {
  const sections = [
    ["JOB TITLE", result.title],
    ["Company Overview", result.companyOverview],
    ["Job Description", result.description],
    ["Requirements", result.requirements],
    ["Salary & Benefits", result.salaryBenefits],
    ["Walk-in / Interview Details", result.walkInDetails],
    ...(result.freshersSection ? [["Freshers Welcome", result.freshersSection]] : []),
    ["About Company", result.aboutCompany],
    ["How to Apply", result.howToApply],
  ];
  return sections.filter(([, v]) => v).map(([title, content]) => `${title}\n${"-".repeat(title.length)}\n${content}\n`).join("\n");
}
