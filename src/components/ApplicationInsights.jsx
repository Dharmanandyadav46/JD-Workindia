export default function ApplicationInsights({
  insights = [],
  targetAudience = "",
  bestTime = "",
  boostScore = 0,
  competitorKeywords = [],
}) {
  if (!insights.length && !targetAudience && !bestTime && !competitorKeywords.length) return null;

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 sm:p-5">
      <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
        <svg className="h-4 w-4 text-[var(--accent-orange)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
        Application-Boosting Intelligence
      </h3>

      {boostScore > 0 && (
        <div className="mb-3 flex items-center gap-3 rounded-lg border border-[var(--accent-orange)]/20 bg-[var(--accent-orange)]/5 px-4 py-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent-orange)]/10">
            <span className="text-lg font-bold text-[var(--accent-orange)]">{boostScore}</span>
          </div>
          <div>
            <p className="text-xs font-medium text-[var(--text-secondary)]">Application Boost Score</p>
            <p className="text-sm text-[var(--text-primary)]">
              {boostScore >= 80
                ? "This post is highly optimized to attract applications."
                : boostScore >= 60
                  ? "Good potential. Apply the tips below to improve."
                  : "Needs optimization. Follow the insights below."}
            </p>
          </div>
        </div>
      )}

      <div className="grid gap-3 sm:grid-cols-2">
        {bestTime && (
          <div className="rounded-lg border border-[var(--border)]/50 bg-[var(--bg-primary)]/50 p-3">
            <p className="text-[10px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
              🕐 Best Time to Post
            </p>
            <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
              {bestTime}
            </p>
          </div>
        )}

        {targetAudience && (
          <div className="rounded-lg border border-[var(--border)]/50 bg-[var(--bg-primary)]/50 p-3 sm:col-span-2">
            <p className="text-[10px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
              🎯 Target Audience
            </p>
            <p className="mt-1 text-sm text-[var(--text-primary)]">
              {targetAudience}
            </p>
          </div>
        )}
      </div>

      {insights.length > 0 && (
        <div className="mt-3 space-y-2">
          <p className="text-xs font-semibold text-[var(--text-secondary)]">
            Application-Boosting Tips
          </p>
          {insights.map((tip, i) => (
            <div
              key={i}
              className="flex items-start gap-2.5 rounded-lg border border-[var(--border)]/50 bg-[var(--bg-primary)]/50 px-3 py-2.5"
            >
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--accent-orange)]/10 text-[10px] font-bold text-[var(--accent-orange)]">
                {i + 1}
              </span>
              <p className="text-sm leading-snug text-[var(--text-primary)]">{tip}</p>
            </div>
          ))}
        </div>
      )}

      {competitorKeywords.length > 0 && (
        <div className="mt-3">
          <p className="mb-1.5 text-xs font-semibold text-[var(--text-secondary)]">
            🏆 Competitor Keywords to Include
          </p>
          <div className="flex flex-wrap gap-1.5">
            {competitorKeywords.map((kw, i) => (
              <span
                key={i}
                className="rounded-full bg-purple-500/10 px-2.5 py-1 text-[11px] font-medium text-purple-400"
              >
                #{kw}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
