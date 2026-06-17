export default function JDAnalysisCard({ analysis }) {
  if (!analysis) return null;
  const fields = [
    { label: "Role", value: analysis.role, icon: "💼" },
    { label: "Experience", value: analysis.experience, icon: "📅" },
    { label: "Salary", value: analysis.salary, icon: "💰" },
    { label: "Education", value: analysis.education, icon: "🎓" },
    { label: "Openings", value: analysis.openings, icon: "👥" },
    { label: "Shift", value: analysis.shiftTimings, icon: "🕐" },
  ].filter((f) => f.value && f.value !== "Not specified" && f.value !== "");

  if (fields.length === 0) return null;

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 sm:p-5">
      <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
        <svg className="h-4 w-4 text-[var(--accent-orange)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        AI-Extracted Job Analysis
      </h3>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {fields.map((f, i) => (
          <div
            key={i}
            className="rounded-lg border border-[var(--border)]/50 bg-[var(--bg-primary)]/50 px-3 py-2.5"
          >
            <p className="text-[10px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
              {f.icon} {f.label}
            </p>
            <p className="mt-0.5 text-sm font-medium text-[var(--text-primary)]">
              {f.value}
            </p>
          </div>
        ))}
      </div>
      {analysis.skills && analysis.skills.length > 0 && (
        <div className="mt-3">
          <p className="mb-1.5 text-[10px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
            🎯 Skills Detected
          </p>
          <div className="flex flex-wrap gap-1.5">
            {analysis.skills.map((s, i) => (
              <span
                key={i}
                className="rounded-full bg-[var(--accent-orange)]/10 px-2.5 py-1 text-[11px] font-medium text-[var(--accent-orange)]"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
