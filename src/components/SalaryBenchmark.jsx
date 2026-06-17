export default function SalaryBenchmark({ data }) {
  if (!data) return null;

  const items = [
    { label: "Optimal Range", value: data.optimalRange, icon: "💰" },
    { label: "Competitors Offer", value: data.competitorOffers, icon: "🏢" },
    { label: "Minimum Attractive", value: data.minimumAttractive, icon: "📊" },
  ].filter((f) => f.value);

  if (items.length === 0) return null;

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 sm:p-5">
      <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
        <svg className="h-4 w-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        Salary Benchmarking
      </h3>
      <div className="grid gap-2 sm:grid-cols-3">
        {items.map((item, i) => (
          <div
            key={i}
            className="rounded-lg border border-[var(--border)]/50 bg-[var(--bg-primary)]/50 p-3"
          >
            <p className="text-[10px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
              {item.icon} {item.label}
            </p>
            <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
              {item.value}
            </p>
          </div>
        ))}
      </div>
      {data.uniquePerk && (
        <div className="mt-3 flex items-start gap-2.5 rounded-lg border border-amber-500/20 bg-amber-500/5 p-3">
          <span className="text-lg leading-none">💡</span>
          <div>
            <p className="text-xs font-medium text-amber-400">Unique Low-Cost Perk Suggestion</p>
            <p className="mt-0.5 text-sm text-[var(--text-primary)]">{data.uniquePerk}</p>
          </div>
        </div>
      )}
    </div>
  );
}
