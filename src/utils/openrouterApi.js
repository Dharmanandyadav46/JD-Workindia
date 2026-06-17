export async function fetchModels(apiKey) {
  const response = await fetch("https://openrouter.ai/api/v1/models", {
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Failed to fetch models: ${response.status} ${error}`);
  }

  const data = await response.json();
  return (data.data || []).map((m) => ({
    id: m.id,
    name: m.name || m.id,
    provider: (m.id || "").split("/")[0] || "unknown",
    description: m.description || "",
    pricing: m.pricing || {},
    context_length: m.context_length || 0,
  }));
}

export async function generateJobPost({ apiKey, model, prompt }) {
  const siteUrl = import.meta.env.VITE_SITE_URL || "http://localhost:5173";
  const siteName = import.meta.env.VITE_SITE_NAME || "JobPost AI";

  const response = await fetch(
    "https://openrouter.ai/api/v1/chat/completions",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": siteUrl,
        "X-Title": siteName,
      },
      body: JSON.stringify({
        model,
        messages: [
          {
            role: "system",
            content:
              "You are an expert BPO recruitment AI for Indian job platforms. Your goal is to MAXIMIZE APPLICATIONS. Analyze job descriptions deeply and generate comprehensive, platform-optimized job posts. Output ONLY valid JSON with no markdown formatting or code blocks around it.",
          },
          { role: "user", content: prompt },
        ],
        temperature: 0.7,
        max_tokens: 8000,
      }),
    }
  );

  if (!response.ok) {
    const errBody = await response.text();
    let msg = `API error ${response.status}`;
    try {
      const parsed = JSON.parse(errBody);
      msg = parsed.error?.message || parsed.message || msg;
    } catch {}
    throw new Error(msg);
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content || "";
}
