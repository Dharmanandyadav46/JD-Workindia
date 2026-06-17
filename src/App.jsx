import { useState, useEffect, useCallback } from "react";
import Header from "./components/Header";
import InputForm from "./components/InputForm";
import OutputPanel from "./components/OutputPanel";
import LoadingState from "./components/LoadingState";
import EmptyState from "./components/EmptyState";
import ProTips from "./components/ProTips";
import Toast from "./components/Toast";
import SettingsModal from "./components/SettingsModal";
import { useModels } from "./hooks/useModels";
import { useGenerate } from "./hooks/useGenerate";
import { useToast } from "./hooks/useToast";

export default function App() {
  const [apiKey, setApiKey] = useState(() => {
    return (
      localStorage.getItem("openrouter_api_key") ||
      import.meta.env.VITE_OPENROUTER_API_KEY ||
      ""
    );
  });
  const [selectedModel, setSelectedModel] = useState(() => {
    return localStorage.getItem("selected_model") || "";
  });
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [currentPlatform, setCurrentPlatform] = useState("workindia");

  const { models, isLoading: modelsLoading, refreshModels } = useModels(apiKey);
  const { result, loading, error, generate, reset } = useGenerate();
  const { toasts, addToast, removeToast } = useToast();

  useEffect(() => {
    if (apiKey) refreshModels();
  }, [apiKey, refreshModels]);

  const handleSaveApiKey = useCallback((key) => {
    setApiKey(key);
    localStorage.setItem("openrouter_api_key", key);
    addToast("API key saved successfully", "success");
  }, [addToast]);

  const handleSelectModel = useCallback((modelId) => {
    setSelectedModel(modelId);
    localStorage.setItem("selected_model", modelId);
  }, []);

  const handleRefreshModels = useCallback(() => {
    if (!apiKey) {
      addToast("Please set your API key first in Settings", "warning");
      return;
    }
    refreshModels();
    addToast("Model list refreshed", "info");
  }, [apiKey, refreshModels, addToast]);

  const handleGenerate = useCallback(
    async (formData) => {
      if (!apiKey) {
        addToast("Please set your OpenRouter API key in Settings", "error");
        return;
      }
      if (!selectedModel) {
        addToast("Please select an AI model", "warning");
        return;
      }
      if (!formData.jdText || formData.jdText.length < 20) {
        addToast("Please paste a complete job description (at least 20 characters)", "warning");
        return;
      }

      setCurrentPlatform(formData.platform || "workindia");

      const genResult = await generate({ apiKey, model: selectedModel, formData });

      if (genResult) {
        addToast("✅ Job post generated successfully!", "success");
      }
    },
    [apiKey, selectedModel, generate, addToast]
  );

  const handleRetry = useCallback(() => {
    reset();
  }, [reset]);

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Header onOpenSettings={() => setSettingsOpen(true)} />

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 sm:p-6">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-sm font-semibold text-[var(--text-primary)]">
                  Paste Job Description
                </h2>
                <span className="rounded-full bg-[var(--accent-orange)]/10 px-2.5 py-0.5 text-[10px] font-medium text-[var(--accent-orange)]">
                  AI Does Everything
                </span>
              </div>
              <InputForm
                models={models}
                selectedModel={selectedModel}
                onSelectModel={handleSelectModel}
                onGenerate={handleGenerate}
                isGenerating={loading}
                onRefreshModels={handleRefreshModels}
                modelsLoading={modelsLoading}
              />
            </div>
          </div>

          <div className="lg:col-span-2">
            {loading ? (
              <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 sm:p-6">
                <LoadingState />
              </div>
            ) : result ? (
              <OutputPanel
                result={result}
                platform={currentPlatform}
                loading={false}
                error={null}
                onRetry={null}
              />
            ) : error ? (
              <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 sm:p-6">
                <div className="text-center">
                  <svg className="mx-auto mb-3 h-10 w-10 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                  </svg>
                  <p className="mb-1 text-sm font-medium text-red-400">Generation Failed</p>
                  <p className="mb-1 max-w-xs text-xs text-red-400/80">{error}</p>
                  <p className="mb-4 text-[10px] text-[var(--text-muted)]">
                    Check browser console (F12) for details.
                  </p>
                  <button
                    onClick={handleRetry}
                    className="rounded-lg border border-[var(--border)] px-4 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-orange)] hover:text-[var(--accent-orange)]"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 sm:p-6">
                <EmptyState />
              </div>
            )}
          </div>
        </div>

        <div className="mt-6">
          <ProTips />
        </div>
      </main>

      <footer className="border-t border-[var(--border)] py-6 text-center text-xs text-[var(--text-muted)]">
        <p>JobPost AI — BPO SEO Generator for WorkIndia &amp; Apna</p>
        <p className="mt-1">
          Powered by{" "}
          <a href="https://openrouter.ai" target="_blank" rel="noopener noreferrer" className="text-[var(--accent-orange)] hover:underline">
            OpenRouter AI
          </a>
        </p>
      </footer>

      <SettingsModal
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        apiKey={apiKey}
        onSaveApiKey={handleSaveApiKey}
      />

      <Toast toasts={toasts} onRemove={removeToast} />
    </div>
  );
}
