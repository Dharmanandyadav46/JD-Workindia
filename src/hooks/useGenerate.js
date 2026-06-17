import { useState, useCallback } from "react";
import { generateJobPost } from "../utils/openrouterApi";
import { buildPrompt } from "../utils/buildPrompt";
import { parseResponse } from "../utils/parseResponse";

export function useGenerate() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const generate = useCallback(async ({ apiKey, model, formData }) => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const prompt = buildPrompt(formData);
      console.log("📤 Prompt length:", prompt.length, "chars");
      const rawText = await generateJobPost({ apiKey, model, prompt });
      console.log("📥 Response length:", rawText?.length, "chars");
      if (!rawText || rawText.length < 10) {
        throw new Error("AI returned an empty response. Try a different model.");
      }
      const parsed = parseResponse(rawText);
      if (!parsed.title && !parsed.description) {
        console.warn("⚠️ Parsed result missing key fields:", parsed);
        parsed.title = parsed.title || formData.jdText?.slice(0, 60) || "Job Post";
        parsed.description = parsed.description || formData.jdText?.slice(0, 200) || "";
      }
      setResult(parsed);
      return parsed;
    } catch (err) {
      const message = err.message || "Generation failed. Please try again.";
      console.error("❌ Generation error:", err);
      setError(message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setResult(null);
    setError(null);
    setLoading(false);
  }, []);

  return { result, loading, error, generate, reset };
}
