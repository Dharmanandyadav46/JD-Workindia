import { useState, useEffect, useCallback } from "react";
import { fetchModels } from "../utils/openrouterApi";
import { DEFAULT_MODELS } from "../constants/defaultModels";

export function useModels(apiKey) {
  const [models, setModels] = useState(DEFAULT_MODELS);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const refreshModels = useCallback(async () => {
    if (!apiKey) {
      setModels(DEFAULT_MODELS);
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      const fetched = await fetchModels(apiKey);
      if (fetched.length > 0) {
        setModels(fetched);
        localStorage.setItem("cached_models", JSON.stringify(fetched));
      }
    } catch (err) {
      setError(err.message);
      const cached = localStorage.getItem("cached_models");
      if (cached) {
        try {
          setModels(JSON.parse(cached));
        } catch {}
      }
    } finally {
      setIsLoading(false);
    }
  }, [apiKey]);

  useEffect(() => {
    const cached = localStorage.getItem("cached_models");
    if (cached) {
      try {
        setModels(JSON.parse(cached));
      } catch {}
    }
  }, []);

  const filteredModels = useCallback(
    (searchTerm) => {
      if (!searchTerm) return models;
      const term = searchTerm.toLowerCase();
      return models.filter(
        (m) =>
          m.name?.toLowerCase().includes(term) ||
          m.id?.toLowerCase().includes(term) ||
          m.provider?.toLowerCase().includes(term)
      );
    },
    [models]
  );

  return { models, isLoading, error, refreshModels, filteredModels };
}
