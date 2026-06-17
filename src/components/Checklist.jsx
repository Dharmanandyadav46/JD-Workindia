export default function Checklist({ keywords = [], platform }) {
  const baseItems = [
    { label: "SEO-Optimized Title (< 60 chars)", check: true },
    { label: "Salary Range Mentioned", check: true },
    { label: "Location Clearly Specified", check: true },
    { label: "Key Skills Listed", check: keywords.length > 0 },
    { label: "Company Overview Included", check: true },
    { label: "Multiple Title Variants Generated", check: true },
    { label: "How to Apply Section", check: true },
    { label: "Target Keywords Used (5+)", check: keywords.length >= 5 },
    { label: "Mobile-Friendly Formatting", check: true },
  ];

  if (platform === "workindia") {
    baseItems.push(
      { label: "Hindi/English Mix (Hinglish)", check: true },
      { label: "Walk-In Interview Details", check: true },
      { label: "No Experience Needed Option", check: true },
      { label: "Short & Punchy Title", check: true }
    );
  } else {
    baseItems.push(
      { label: "Detailed JD for Better Ranking", check: true },
      { label: "Company Culture Mentioned", check: true },
      { label: "Shift Timings Clearly Stated", check: true },
      { label: "Training & Growth Path", check: true }
    );
  }

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 sm:p-5">
      <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
        <svg className="h-4 w-4 text-[var(--accent-orange)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        SEO Optimization Checklist
      </h3>
      <div className="grid gap-1.5 sm:grid-cols-2">
        {baseItems.map((item, i) => (
          <div
            key={i}
            className={`flex items-start gap-2.5 rounded-lg px-3 py-2 text-xs ${
              item.check
                ? "text-emerald-400"
                : "text-[var(--text-muted)]"
            }`}
          >
            {item.check ? (
              <svg className="mt-0.5 h-3.5 w-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              <svg className="mt-0.5 h-3.5 w-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            )}
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
