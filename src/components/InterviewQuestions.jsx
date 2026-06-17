export default function InterviewQuestions({ questions = [] }) {
  if (!questions || questions.length === 0) return null;

  const types = [...new Set(questions.map((q) => q.type))];

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 sm:p-5">
      <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
        <svg className="h-4 w-4 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
        AI-Generated Interview Questions ({questions.length})
      </h3>
      <div className="space-y-3">
        {types.map((type) => {
          const qs = questions.filter((q) => q.type === type);
          return (
            <div key={type}>
              <p className="mb-1.5 text-xs font-semibold text-[var(--text-secondary)]">
                {type}
              </p>
              <div className="space-y-2">
                {qs.map((q, i) => (
                  <div
                    key={i}
                    className="rounded-lg border border-[var(--border)]/50 bg-[var(--bg-primary)]/50 p-3"
                  >
                    <p className="text-sm font-medium text-[var(--text-primary)]">
                      Q{i + 1}. {q.question}
                    </p>
                    {q.expectedAnswer && (
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                        <span className="font-medium text-emerald-400">Expected: </span>
                        {q.expectedAnswer}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
