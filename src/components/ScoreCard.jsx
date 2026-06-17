export default function ScoreCard({ score = 0 }) {
  const getColor = (s) => {
    if (s >= 85) return "text-emerald-400";
    if (s >= 70) return "text-amber-400";
    return "text-red-400";
  };

  const getBg = (s) => {
    if (s >= 85) return "bg-emerald-500/10 border-emerald-500/30";
    if (s >= 70) return "bg-amber-500/10 border-amber-500/30";
    return "bg-red-500/10 border-red-500/30";
  };

  const getLabel = (s) => {
    if (s >= 85) return "Excellent";
    if (s >= 70) return "Good";
    if (s >= 50) return "Needs Work";
    return "Poor";
  };

  const getMessage = (s) => {
    if (s >= 85)
      return "Your job post is highly optimized and likely to rank in top results within 24 hours.";
    if (s >= 70)
      return "Your job post is on track. Add more target keywords to improve further.";
    if (s >= 50)
      return "Your job post needs more SEO optimization. Follow the checklist below.";
    return "Your job post needs significant improvement. Use more keywords and optimize the structure.";
  };

  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 sm:p-5">
      <h3 className="mb-4 text-sm font-semibold text-[var(--text-primary)]">
        SEO Score
      </h3>
      <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-5">
        <div className="relative flex items-center justify-center">
          <svg className="h-24 w-24 -rotate-90 sm:h-28 sm:w-28" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r={radius}
              fill="none"
              stroke="var(--border)"
              strokeWidth="6"
            />
            <circle
              cx="50"
              cy="50"
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              className={getColor(score)}
              style={{ transition: "stroke-dashoffset 1s ease-in-out" }}
            />
          </svg>
          <span
            className={`absolute text-2xl font-bold sm:text-3xl ${getColor(score)}`}
          >
            {score}
          </span>
        </div>
        <div className="text-center sm:text-left">
          <span
            className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${getBg(score)} ${getColor(score)}`}
          >
            {getLabel(score)}
          </span>
          <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
            {getMessage(score)}
          </p>
        </div>
      </div>
    </div>
  );
}
