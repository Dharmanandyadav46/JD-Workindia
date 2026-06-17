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
      const rawText = await generateJobPost({ apiKey, model, prompt });
      const parsed = parseResponse(rawText);
      setResult(parsed);
      return parsed;
    } catch (err) {
      const message = err.message || "Generation failed. Please try again.";
      setError(message);
      throw err;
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
