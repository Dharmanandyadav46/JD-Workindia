import { useState, useMemo } from "react";

export default function ModelSelector({
  models,
  selectedModel,
  onSelectModel,
  isLoading,
  onRefresh,
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const filtered = useMemo(() => {
    if (!searchTerm) return models;
    const term = searchTerm.toLowerCase();
    return models.filter(
      (m) =>
        m.name?.toLowerCase().includes(term) ||
        m.id?.toLowerCase().includes(term) ||
        m.provider?.toLowerCase().includes(term)
    );
  }, [models, searchTerm]);

  const selected = models.find((m) => m.id === selectedModel);

  return (
    <div className="relative">
      <label className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]">
        AI Model
      </label>
      <div className="flex gap-2">
        <div className="relative flex-1">
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="flex w-full items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--bg-input)] px-3 py-2.5 text-left text-sm text-[var(--text-primary)] transition-colors hover:border-[var(--accent-orange)]"
          >
            <span className="truncate">
              {selected ? (
                <span>
                  <span className="text-[var(--text-muted)]">
                    {selected.provider} /
                  </span>{" "}
                  {selected.name}
                </span>
              ) : (
                <span className="text-[var(--text-muted)]">
                  Select a model...
                </span>
              )}
            </span>
            <svg
              className={`h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform ${
                isOpen ? "rotate-180" : ""
              }`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {isOpen && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setIsOpen(false)}
              />
              <div className="absolute left-0 right-0 top-full z-20 mt-1 overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--bg-card)] shadow-2xl">
                <div className="border-b border-[var(--border)] p-2">
                  <input
                    type="text"
                    placeholder="Search models..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full rounded-md border border-[var(--border)] bg-[var(--bg-input)] px-2.5 py-1.5 text-xs text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none focus:border-[var(--accent-orange)]"
                    autoFocus
                  />
                </div>
                <div className="max-h-60 overflow-y-auto">
                  {filtered.map((model) => (
                    <button
                      key={model.id}
                      type="button"
                      onClick={() => {
                        onSelectModel(model.id);
                        setIsOpen(false);
                        setSearchTerm("");
                      }}
                      className={`flex w-full items-center gap-3 px-3 py-2.5 text-left text-xs transition-colors hover:bg-[var(--bg-hover)] ${
                        selectedModel === model.id
                          ? "bg-[var(--accent-orange)]/5 text-[var(--accent-orange)]"
                          : "text-[var(--text-secondary)]"
                      }`}
                    >
                      <div
                        className={`h-2 w-2 shrink-0 rounded-full ${
                          selectedModel === model.id
                            ? "bg-[var(--accent-orange)]"
                            : "bg-[var(--text-muted)]"
                        }`}
                      />
                      <div className="min-w-0 flex-1">
                        <div className="font-medium text-[var(--text-primary)]">
                          {model.name}
                        </div>
                        <div className="mt-0.5 text-[10px] text-[var(--text-muted)]">
                          {model.provider} &middot; {model.id}
                        </div>
                      </div>
                    </button>
                  ))}
                  {filtered.length === 0 && (
                    <div className="px-3 py-6 text-center text-xs text-[var(--text-muted)]">
                      No models found
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={onRefresh}
          disabled={isLoading}
          className="flex shrink-0 items-center justify-center rounded-lg border border-[var(--border)] px-3 text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-orange)] hover:text-[var(--accent-orange)] disabled:opacity-50"
          title="Refresh models from OpenRouter"
        >
          <svg
            className={`h-4 w-4 ${isLoading ? "animate-spin" : ""}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
