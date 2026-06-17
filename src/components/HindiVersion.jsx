import { useState } from "react";
import { copyToClipboard } from "../utils/copyToClipboard";

export default function HindiVersion({ text }) {
  const [copied, setCopied] = useState(false);

  if (!text || text.length < 10) return null;

  async function handleCopy() {
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 sm:p-5">
      <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
        <span className="text-lg">🇮🇳</span>
        Hindi Version (हिंदी संस्करण)
      </h3>
      <div className="rounded-lg border border-[var(--border)]/50 bg-[var(--bg-primary)]/50 p-3">
        <p className="whitespace-pre-wrap text-sm leading-relaxed text-[var(--text-primary)]">
          {text}
        </p>
      </div>
      <button
        onClick={handleCopy}
        className="mt-2 flex items-center gap-2 rounded-lg border border-[var(--border)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-orange)] hover:text-[var(--accent-orange)]"
      >
        {copied ? (
          <>
            <svg className="h-3.5 w-3.5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            Copied!
          </>
        ) : (
          <>
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
            Copy Hindi Version
          </>
        )}
      </button>
    </div>
  );
}
