export const DEFAULT_MODELS = [
  {
    id: "google/gemini-2.0-flash-001",
    name: "Gemini 2.0 Flash",
    provider: "Google",
    description: "Fast, free tier available, great for SEO content",
  },
  {
    id: "meta-llama/llama-3.3-70b-instruct",
    name: "Llama 3.3 70B",
    provider: "Meta",
    description: "Strong reasoning, excellent Indian job post quality",
  },
  {
    id: "mistralai/mistral-small-3.1-24b-instruct",
    name: "Mistral Small 3.1 24B",
    provider: "Mistral",
    description: "Fast and cost-effective for structured content",
  },
  {
    id: "nousresearch/hermes-3-llama-3.1-405b",
    name: "Hermes 3 405B",
    provider: "Nous Research",
    description: "Deep reasoning for high-quality SEO output",
  },
  {
    id: "qwen/qwen2.5-72b-instruct",
    name: "Qwen 2.5 72B",
    provider: "Alibaba",
    description: "Strong multilingual support, good for Hindi/English",
  },
  {
    id: "deepseek/deepseek-chat",
    name: "DeepSeek V3",
    provider: "DeepSeek",
    description: "Excellent structured output, very affordable",
  },
  {
    id: "openai/gpt-4o-mini",
    name: "GPT-4o Mini",
    provider: "OpenAI",
    description: "Fast and reliable for structured job posts",
  },
  {
    id: "anthropic/claude-3.5-haiku",
    name: "Claude 3.5 Haiku",
    provider: "Anthropic",
    description: "Fast, high-quality, great for Indian English",
  },
  {
    id: "cohere/command-r-plus-08-2024",
    name: "Command R+",
    provider: "Cohere",
    description: "Optimized for RAG and structured generation",
  },
];

export const PLATFORM_GUIDE = {
  workindia: {
    label: "WorkIndia",
    color: "accent-blue",
    description: "Blue-collar & semi-skilled jobs platform",
    tips: [
      "Keep title short (3-8 words)",
      "Mention salary clearly in title if possible",
      "Use Hindi+English mix for wider reach",
      "Add multiple locations if hiring in many cities",
      "Highlight 'No Experience Needed' for freshers",
      "Include walk-in interview details if applicable",
    ],
  },
  apna: {
    label: "Apna",
    color: "accent-green",
    description: "Professional network for Indian job seekers",
    tips: [
      "Detailed job description helps ranking",
      "Include company culture and growth path",
      "Mention specific skills required",
      "Add shift timings clearly",
      "Use keywords that job seekers search",
      "Highlight training and certification offered",
    ],
  },
};
