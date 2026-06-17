export default function LoadingState() {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <div className="relative mb-6">
        <div className="h-14 w-14 animate-spin rounded-full border-4 border-[var(--border)] border-t-[var(--accent-orange)]" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-3 w-3 rounded-full bg-[var(--accent-orange)]" />
        </div>
      </div>
      <div className="space-y-2 text-center">
        <p className="font-medium text-[var(--text-primary)]">
          Generating Your SEO Job Post...
        </p>
        <p className="text-sm text-[var(--text-muted)]">
          AI is crafting platform-optimized content
        </p>
      </div>
      <div className="mt-8 flex gap-1.5">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="h-1.5 w-12 animate-pulse rounded-full bg-[var(--accent-orange)]/30"
            style={{ animationDelay: `${i * 200}ms` }}
          />
        ))}
      </div>
    </div>
  );
}
