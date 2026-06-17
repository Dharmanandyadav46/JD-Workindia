export default function ProTips() {
  const tips = [
    {
      icon: "🎯",
      title: "Use Target Keywords",
      desc: "Add 5-10 high-intent keywords like 'urgent hiring', 'walk-in interview', 'freshers welcome'",
    },
    {
      icon: "📝",
      title: "Keep Title Under 60 Chars",
      desc: "Short titles with salary mentioned perform 40% better on WorkIndia",
    },
    {
      icon: "🌏",
      title: "Mix Hindi & English",
      desc: "Hinglish job posts get 2x more views on blue-collar platforms",
    },
    {
      icon: "💰",
      title: "Always Show Salary",
      desc: "Posts with salary range get 70% more applications on Apna",
    },
    {
      icon: "📍",
      title: "Use Multiple Locations",
      desc: "Add nearby areas - many users search by location first",
    },
    {
      icon: "⚡",
      title: "Urgency Works",
      desc: 'Use words like "Immediate Joining", "Urgent Requirement" in your post',
    },
  ];

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 sm:p-5">
      <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
        <svg className="h-4 w-4 text-[var(--accent-orange)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
        Pro Tips for BPO Job Posts
      </h3>
      <div className="grid gap-2.5 sm:grid-cols-2">
        {tips.map((tip, i) => (
          <div
            key={i}
            className="rounded-lg border border-[var(--border)]/50 bg-[var(--bg-primary)]/50 p-3 transition-colors hover:border-[var(--accent-orange)]/30"
          >
            <div className="flex items-start gap-2.5">
              <span className="mt-0.5 text-lg leading-none">{tip.icon}</span>
              <div>
                <p className="text-sm font-medium text-[var(--text-primary)]">
                  {tip.title}
                </p>
                <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                  {tip.desc}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
