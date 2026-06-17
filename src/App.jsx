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
      if (!formData.jobTitle || !formData.companyName || !formData.location) {
        addToast("Please fill in Job Title, Company, and Location", "warning");
        return;
      }

      setCurrentPlatform(formData.platform || "workindia");

      try {
        await generate({ apiKey, model: selectedModel, formData });
        addToast("Job post generated successfully!", "success");
      } catch (err) {
        addToast(err.message || "Generation failed. Please try again.", "error");
      }
    },
    [apiKey, selectedModel, generate, addToast]
  );

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Header onOpenSettings={() => setSettingsOpen(true)} />

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        <div className="grid gap-6 lg:grid-cols-5">
          {/* Left Column - Form */}
          <div className="lg:col-span-3">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 sm:p-6">
              <h2 className="mb-5 text-sm font-semibold text-[var(--text-primary)]">
                Job Details
              </h2>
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

          {/* Right Column - Output */}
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
                <OutputPanel
                  result={null}
                  platform={currentPlatform}
                  loading={false}
                  error={error}
                  onRetry={() => {}}
                />
              </div>
            ) : (
              <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 sm:p-6">
                <EmptyState />
              </div>
            )}
          </div>
        </div>

        {/* Pro Tips - Full Width */}
        <div className="mt-6">
          <ProTips />
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--border)] py-6 text-center text-xs text-[var(--text-muted)]">
        <p>JobPost AI — BPO SEO Generator for WorkIndia &amp; Apna</p>
        <p className="mt-1">
          Powered by{" "}
          <a
            href="https://openrouter.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--accent-orange)] hover:underline"
          >
            OpenRouter AI
          </a>
        </p>
      </footer>

      {/* Settings Modal */}
      <SettingsModal
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        apiKey={apiKey}
        onSaveApiKey={handleSaveApiKey}
      />

      {/* Toast */}
      <Toast toasts={toasts} onRemove={removeToast} />
    </div>
  );
}
