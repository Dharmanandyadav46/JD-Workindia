import { useState } from "react";

export default function SettingsModal({ isOpen, onClose, apiKey, onSaveApiKey }) {
  const [key, setKey] = useState(apiKey || "");

  if (!isOpen) return null;

  function handleSave() {
    onSaveApiKey(key.trim());
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-6 shadow-2xl">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-[var(--text-primary)]">Settings</h2>
          <button
            onClick={onClose}
            className="text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="space-y-5">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]">
              OpenRouter API Key
            </label>
            <input
              type="password"
              value={key}
              onChange={(e) => setKey(e.target.value)}
              placeholder="sk-or-v1-..."
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-input)] px-3 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none transition-colors focus:border-[var(--accent-orange)]"
            />
            <p className="mt-1.5 text-xs text-[var(--text-muted)]">
              Get your free API key from{" "}
              <a
                href="https://openrouter.ai/keys"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--accent-blue)] underline hover:text-[var(--accent-orange)]"
              >
                openrouter.ai/keys
              </a>
            </p>
          </div>

          <div className="rounded-lg border border-[var(--border)]/50 bg-[var(--bg-primary)]/50 p-3">
            <p className="text-xs text-[var(--text-muted)]">
              Your API key is stored locally in your browser and never sent to our servers.
              It is used only to communicate with OpenRouter AI.
            </p>
          </div>

          <button
            onClick={handleSave}
            disabled={!key.trim()}
            className="w-full rounded-lg bg-[var(--accent-orange)] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-orange-hover)] disabled:opacity-50"
          >
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
}
