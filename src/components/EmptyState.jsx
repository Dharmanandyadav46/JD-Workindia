export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-[var(--bg-card)] ring-1 ring-[var(--border)]">
        <svg className="h-10 w-10 text-[var(--text-muted)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
        </svg>
      </div>
      <h3 className="mb-2 text-lg font-semibold text-[var(--text-primary)]">
        No Job Post Generated Yet
      </h3>
      <p className="mx-auto mb-6 max-w-sm text-sm text-[var(--text-muted)]">
        Fill in the job details, select a platform, and click Generate to
        create an AI-powered SEO-optimized job post that ranks on WorkIndia
        &amp; Apna.
      </p>
      <div className="flex flex-wrap justify-center gap-2 text-xs text-[var(--text-muted)]">
        <span className="rounded-md bg-[var(--bg-card)] px-3 py-1.5 ring-1 ring-[var(--border)]">
          🎯 SEO Optimized
        </span>
        <span className="rounded-md bg-[var(--bg-card)] px-3 py-1.5 ring-1 ring-[var(--border)]">
          🤖 AI Powered
        </span>
        <span className="rounded-md bg-[var(--bg-card)] px-3 py-1.5 ring-1 ring-[var(--border)]">
          📱 Platform Ready
        </span>
      </div>
    </div>
  );
}
