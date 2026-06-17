export default function TitleVariants({ titles = [] }) {
  if (!titles || titles.length === 0) return null;

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 sm:p-5">
      <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
        <svg className="h-4 w-4 text-[var(--accent-orange)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A2 2 0 013 12V7a4 4 0 014-4z" />
        </svg>
        Title Variants
      </h3>
      <div className="grid gap-2 sm:grid-cols-2">
        {titles.map((title, i) => (
          <div
            key={i}
            className="flex items-start gap-2.5 rounded-lg border border-[var(--border)]/50 bg-[var(--bg-primary)]/50 px-3 py-2.5"
          >
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--accent-orange)]/10 text-[10px] font-bold text-[var(--accent-orange)]">
              {i + 1}
            </span>
            <p className="text-sm leading-snug text-[var(--text-primary)]">
              {title}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
