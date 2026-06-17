import { useState, useCallback } from "react";
import { CITIES } from "../constants/cities";
import { CATEGORIES } from "../constants/categories";
import ModelSelector from "./ModelSelector";

export default function InputForm({
  models,
  selectedModel,
  onSelectModel,
  onGenerate,
  isGenerating,
  onRefreshModels,
  modelsLoading,
}) {
  const [formData, setFormData] = useState({
    jobTitle: "",
    companyName: "",
    location: "",
    category: "",
    platform: "workindia",
    jobType: "full-time",
    minExperience: 0,
    maxExperience: 2,
    minSalary: 10000,
    maxSalary: 25000,
    openings: 5,
    skills: [],
    description: "",
    targetKeywords: [],
  });
  const [skillInput, setSkillInput] = useState("");
  const [keywordInput, setKeywordInput] = useState("");

  const updateField = useCallback((field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  }, []);

  function addSkill() {
    const trimmed = skillInput.trim();
    if (trimmed && !formData.skills.includes(trimmed)) {
      updateField("skills", [...formData.skills, trimmed]);
    }
    setSkillInput("");
  }

  function removeSkill(skill) {
    updateField(
      "skills",
      formData.skills.filter((s) => s !== skill)
    );
  }

  function addKeyword() {
    const trimmed = keywordInput.trim();
    if (trimmed && !formData.targetKeywords.includes(trimmed)) {
      updateField("targetKeywords", [...formData.targetKeywords, trimmed]);
    }
    setKeywordInput("");
  }

  function removeKeyword(keyword) {
    updateField(
      "targetKeywords",
      formData.targetKeywords.filter((k) => k !== keyword)
    );
  }

  function handleSubmit(e) {
    e.preventDefault();
    onGenerate(formData);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Platform Selection */}
      <div>
        <label className="mb-2 block text-xs font-medium text-[var(--text-secondary)]">
          Target Platform
        </label>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => updateField("platform", "workindia")}
            className={`flex items-center gap-2.5 rounded-lg border px-4 py-3 text-sm font-medium transition-all ${
              formData.platform === "workindia"
                ? "border-[var(--accent-blue)] bg-blue-500/10 text-[var(--accent-blue)]"
                : "border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent-blue)]/50"
            }`}
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z" />
            </svg>
            WorkIndia
          </button>
          <button
            type="button"
            onClick={() => updateField("platform", "apna")}
            className={`flex items-center gap-2.5 rounded-lg border px-4 py-3 text-sm font-medium transition-all ${
              formData.platform === "apna"
                ? "border-emerald-500 bg-emerald-500/10 text-emerald-400"
                : "border-[var(--border)] text-[var(--text-secondary)] hover:border-emerald-500/50"
            }`}
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
            </svg>
            Apna
          </button>
        </div>
      </div>

      {/* Job Title & Company */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]">
            Job Title *
          </label>
          <input
            type="text"
            value={formData.jobTitle}
            onChange={(e) => updateField("jobTitle", e.target.value)}
            placeholder="e.g., Customer Support Executive"
            required
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-input)] px-3 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none transition-colors focus:border-[var(--accent-orange)]"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]">
            Company Name *
          </label>
          <input
            type="text"
            value={formData.companyName}
            onChange={(e) => updateField("companyName", e.target.value)}
            placeholder="e.g., Tech Solutions Pvt Ltd"
            required
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-input)] px-3 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none transition-colors focus:border-[var(--accent-orange)]"
          />
        </div>
      </div>

      {/* Location & Category */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]">
            Location *
          </label>
          <select
            value={formData.location}
            onChange={(e) => updateField("location", e.target.value)}
            required
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-input)] px-3 py-2.5 text-sm text-[var(--text-primary)] outline-none transition-colors focus:border-[var(--accent-orange)]"
          >
            <option value="" disabled>
              Select city...
            </option>
            {CITIES.map((city) => (
              <option key={city.value} value={city.label}>
                {city.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]">
            Category
          </label>
          <select
            value={formData.category}
            onChange={(e) => updateField("category", e.target.value)}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-input)] px-3 py-2.5 text-sm text-[var(--text-primary)] outline-none transition-colors focus:border-[var(--accent-orange)]"
          >
            <option value="">Select category...</option>
            {CATEGORIES.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Job Type */}
      <div>
        <label className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]">
          Job Type
        </label>
        <div className="flex flex-wrap gap-2">
          {[
            { value: "full-time", label: "Full Time" },
            { value: "part-time", label: "Part Time" },
            { value: "contract", label: "Contract" },
            { value: "internship", label: "Internship" },
            { value: "walk-in", label: "Walk-in" },
          ].map((type) => (
            <button
              key={type.value}
              type="button"
              onClick={() => updateField("jobType", type.value)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-all ${
                formData.jobType === type.value
                  ? "border-[var(--accent-orange)] bg-[var(--accent-orange)]/10 text-[var(--accent-orange)]"
                  : "border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent-orange)]/50"
              }`}
            >
              {type.label}
            </button>
          ))}
        </div>
      </div>

      {/* Experience & Salary */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]">
            Experience (Years)
          </label>
          <div className="flex items-center gap-2">
            <input
              type="number"
              min="0"
              max="20"
              value={formData.minExperience}
              onChange={(e) =>
                updateField("minExperience", Number(e.target.value))
              }
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-input)] px-3 py-2.5 text-sm text-[var(--text-primary)] outline-none transition-colors focus:border-[var(--accent-orange)]"
            />
            <span className="text-xs text-[var(--text-muted)]">to</span>
            <input
              type="number"
              min="0"
              max="20"
              value={formData.maxExperience}
              onChange={(e) =>
                updateField("maxExperience", Number(e.target.value))
              }
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-input)] px-3 py-2.5 text-sm text-[var(--text-primary)] outline-none transition-colors focus:border-[var(--accent-orange)]"
            />
          </div>
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]">
            Salary (₹ per month)
          </label>
          <div className="flex items-center gap-2">
            <input
              type="number"
              min="0"
              step="1000"
              value={formData.minSalary}
              onChange={(e) =>
                updateField("minSalary", Number(e.target.value))
              }
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-input)] px-3 py-2.5 text-sm text-[var(--text-primary)] outline-none transition-colors focus:border-[var(--accent-orange)]"
            />
            <span className="text-xs text-[var(--text-muted)]">to</span>
            <input
              type="number"
              min="0"
              step="1000"
              value={formData.maxSalary}
              onChange={(e) =>
                updateField("maxSalary", Number(e.target.value))
              }
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-input)] px-3 py-2.5 text-sm text-[var(--text-primary)] outline-none transition-colors focus:border-[var(--accent-orange)]"
            />
          </div>
        </div>
      </div>

      {/* Openings */}
      <div>
        <label className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]">
          Number of Openings
        </label>
        <input
          type="number"
          min="1"
          max="500"
          value={formData.openings}
          onChange={(e) => updateField("openings", Number(e.target.value))}
          className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-input)] px-3 py-2.5 text-sm text-[var(--text-primary)] outline-none transition-colors focus:border-[var(--accent-orange)] sm:w-32"
        />
      </div>

      {/* Skills */}
      <div>
        <label className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]">
          Key Skills
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addSkill())}
            placeholder="Type a skill and press Enter"
            className="flex-1 rounded-lg border border-[var(--border)] bg-[var(--bg-input)] px-3 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none transition-colors focus:border-[var(--accent-orange)]"
          />
          <button
            type="button"
            onClick={addSkill}
            className="rounded-lg border border-[var(--border)] px-3 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-orange)] hover:text-[var(--accent-orange)]"
          >
            Add
          </button>
        </div>
        {formData.skills.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {formData.skills.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-orange)]/10 px-2.5 py-1 text-[11px] font-medium text-[var(--accent-orange)]"
              >
                {skill}
                <button
                  type="button"
                  onClick={() => removeSkill(skill)}
                  className="hover:text-[var(--accent-orange-hover)]"
                >
                  <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Target Keywords */}
      <div>
        <label className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]">
          Target Keywords for SEO
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={keywordInput}
            onChange={(e) => setKeywordInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addKeyword())}
            placeholder="e.g., urgent hiring, walk-in, freshers"
            className="flex-1 rounded-lg border border-[var(--border)] bg-[var(--bg-input)] px-3 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none transition-colors focus:border-[var(--accent-orange)]"
          />
          <button
            type="button"
            onClick={addKeyword}
            className="rounded-lg border border-[var(--border)] px-3 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-orange)] hover:text-[var(--accent-orange)]"
          >
            Add
          </button>
        </div>
        {formData.targetKeywords.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {formData.targetKeywords.map((kw) => (
              <span
                key={kw}
                className="inline-flex items-center gap-1 rounded-full bg-blue-500/10 px-2.5 py-1 text-[11px] font-medium text-blue-400"
              >
                {kw}
                <button
                  type="button"
                  onClick={() => removeKeyword(kw)}
                  className="hover:text-blue-300"
                >
                  <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Job Description */}
      <div>
        <label className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]">
          Additional Job Description / Notes
        </label>
        <textarea
          value={formData.description}
          onChange={(e) => updateField("description", e.target.value)}
          placeholder="Add any specific requirements, walk-in details, shift timings, or other notes..."
          rows={3}
          className="w-full resize-none rounded-lg border border-[var(--border)] bg-[var(--bg-input)] px-3 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none transition-colors focus:border-[var(--accent-orange)]"
        />
      </div>

      {/* Model Selector */}
      <ModelSelector
        models={models}
        selectedModel={selectedModel}
        onSelectModel={onSelectModel}
        isLoading={modelsLoading}
        onRefresh={onRefreshModels}
      />

      {/* Submit */}
      <button
        type="submit"
        disabled={isGenerating || !selectedModel}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--accent-orange)] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-[var(--accent-orange-hover)] disabled:opacity-50 shadow-lg shadow-orange-500/20"
      >
        {isGenerating ? (
          <>
            <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            Generating...
          </>
        ) : (
          <>
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
            </svg>
            Generate SEO Job Post
          </>
        )}
      </button>
    </form>
  );
}
