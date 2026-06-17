import { useState, useCallback } from "react";
import ScoreCard from "./ScoreCard";
import Checklist from "./Checklist";
import TitleVariants from "./TitleVariants";
import WhatsAppMessage from "./WhatsAppMessage";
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
          <button
            onClick={onRetry}
            className="rounded-lg bg-red-500/20 px-4 py-2 text-xs font-medium text-red-400 transition-colors hover:bg-red-500/30"
          >
            Try Again
          </button>
        )}
      </div>
    );
  }

  if (!result) return null;

  const platformInfo = PLATFORM_GUIDE[platform] || { label: platform, color: "accent-blue" };
  const fullText = buildFullText(result);

  const [activeTab, setActiveTab] = useState("preview");
  const [copyLabel, setCopyLabel] = useState("Copy");

  const handleCopy = useCallback(async () => {
    const success = await copyToClipboard(fullText);
    if (success) {
      setCopyLabel("Copied!");
      setTimeout(() => setCopyLabel("Copy"), 2000);
    }
  }, [fullText]);

  const handleDownload = useCallback(() => {
    const safeTitle = (result.title || "job-post")
      .replace(/[^a-z0-9]/gi, "-")
      .toLowerCase()
      .slice(0, 40);
    downloadTxt(`${safeTitle}-${platform}`, fullText);
  }, [fullText, result.title, platform]);

  const platformTabs = [
    { id: "preview", label: "Preview" },
    { id: "raw", label: "Raw Text" },
  ];

  return (
    <div className="space-y-4">
      {/* Generated Title Banner */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 sm:p-5">
        <div className="mb-1 flex items-center gap-2">
          <span className="text-xs font-medium text-emerald-400">✓ Generated</span>
          <span className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-medium ${
            platform === "workindia"
              ? "bg-blue-500/10 text-[var(--accent-blue)]"
              : "bg-emerald-500/10 text-emerald-400"
          }`}>
            {platformInfo.label}
          </span>
        </div>
        <h2 className="mt-2 text-lg font-bold leading-snug text-[var(--text-primary)]">
          {result.title || "Job Post Generated"}
        </h2>
      </div>

      {/* Tabs: Preview / Raw */}
      <div className="flex gap-1 rounded-lg border border-[var(--border)] bg-[var(--bg-card)] p-1">
        {platformTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 rounded-md px-3 py-2 text-xs font-medium transition-colors ${
              activeTab === tab.id
                ? "bg-[var(--accent-orange)] text-white"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === "preview" ? (
        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 sm:p-5">
          <div className="prose prose-invert max-w-none space-y-4 text-sm leading-relaxed text-[var(--text-primary)]">
            <Section title="Company Overview" icon="🏢">
              {result.companyOverview}
            </Section>
            <Section title="Job Description" icon="📋">
              {result.description}
            </Section>
            <Section title="Requirements" icon="🎯">
              {result.requirements}
            </Section>
            <Section title="Salary & Benefits" icon="💰">
              {result.salaryBenefits}
            </Section>
            <Section title="Walk-in / Interview Details" icon="📍">
              {result.walkInDetails || "Not specified"}
            </Section>
            <Section title="About Company" icon="🏭">
              {result.aboutCompany}
            </Section>
            <Section title="How to Apply" icon="📝">
              {result.howToApply}
            </Section>
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)]">
          <pre className="max-h-96 overflow-auto whitespace-pre-wrap break-words px-4 py-4 font-mono text-xs leading-relaxed text-[var(--text-secondary)] sm:px-5">
            {fullText}
          </pre>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={handleCopy}
          className="flex items-center gap-2 rounded-lg border border-[var(--border)] px-4 py-2.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-orange)] hover:text-[var(--accent-orange)]"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
          </svg>
          {copyLabel}
        </button>
        <button
          onClick={handleDownload}
          className="flex items-center gap-2 rounded-lg border border-[var(--border)] px-4 py-2.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-orange)] hover:text-[var(--accent-orange)]"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Download .txt
        </button>
      </div>

      {/* SEO Score */}
      <ScoreCard score={result.seoScore || 0} />

      {/* Keywords Display */}
      {result.seoKeywords && result.seoKeywords.length > 0 && (
        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 sm:p-5">
          <h3 className="mb-3 text-sm font-semibold text-[var(--text-primary)]">
            SEO Keywords
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {result.seoKeywords.map((kw, i) => (
              <span
                key={i}
                className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-400"
              >
                #{kw}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Title Variants */}
      <TitleVariants titles={result.titleVariants} />

      {/* Checklist */}
      <Checklist keywords={result.seoKeywords} platform={platform} />

      {/* WhatsApp */}
      <WhatsAppMessage jobPost={result} platform={platform} />
    </div>
  );
}

function Section({ title, icon, children }) {
  if (!children || children === "Not specified") return null;
  return (
    <div>
      <h4 className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
        <span>{icon}</span>
        {title}
      </h4>
      <p className="whitespace-pre-wrap text-sm leading-relaxed text-[var(--text-primary)]">
        {children}
      </p>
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
    ["About Company", result.aboutCompany],
    ["How to Apply", result.howToApply],
  ];

  return sections
    .filter(([, v]) => v)
    .map(([title, content]) => `${title}\n${"-".repeat(title.length)}\n${content}\n`)
    .join("\n");
}
