// Auto-generated from ho_so_suong_mu_v1_4.html via scripts/extract-v14-data.mjs
export interface GeminiModelPreset {
  id: string;
  label: string;
}

export interface OpenAiPreset {
  id: string;
  label: string;
  url: string;
  defaultModel: string;
  placeholder?: string;
}

export const GEMINI_MODELS: GeminiModelPreset[] = [
  {
    "id": "gemini-2.5-flash",
    "label": "Gemini 2.5 Flash (Ổn định — Khuyên dùng)"
  },
  {
    "id": "gemini-2.5-flash-lite",
    "label": "Gemini 2.5 Flash-Lite (Siêu nhanh / tiết kiệm)"
  },
  {
    "id": "gemini-2.5-pro",
    "label": "Gemini 2.5 Pro (Nhập vai tâm lý sâu nhất)"
  },
  {
    "id": "gemini-4-hydrogen",
    "label": "gemini-4-hydrogen (Khuyên dùng — Nhanh & nhập vai sâu)"
  },
  {
    "id": "gemini-3.5-flash-lite",
    "label": "gemini-3.5-flash-lite (Siêu nhanh, tiết kiệm chi phí)"
  },
  {
    "id": "gemini-4-argon",
    "label": "gemini-4-argon (Suy luận sắc sảo, đối đáp tinh vi)"
  },
  {
    "id": "gemini-4-neon",
    "label": "gemini-4-neon (Cao cấp nhất)"
  }
];

export const OPENAI_PRESETS: OpenAiPreset[] = [
  {
    "id": "openai",
    "label": "OpenAI (api.openai.com)",
    "url": "https://api.openai.com/v1/chat/completions",
    "defaultModel": "gpt-4o-mini"
  },
  {
    "id": "openrouter",
    "label": "OpenRouter (openrouter.ai)",
    "url": "https://openrouter.ai/api/v1/chat/completions",
    "defaultModel": "openai/gpt-4o-mini"
  },
  {
    "id": "groq",
    "label": "Groq (api.groq.com)",
    "url": "https://api.groq.com/openai/v1/chat/completions",
    "defaultModel": "llama-3.3-70b-versatile"
  },
  {
    "id": "deepseek",
    "label": "DeepSeek (api.deepseek.com)",
    "url": "https://api.deepseek.com/chat/completions",
    "defaultModel": "deepseek-chat"
  },
  {
    "id": "ollama",
    "label": "Ollama Local (localhost:11434)",
    "url": "http://localhost:11434/v1/chat/completions",
    "defaultModel": "llama3.1"
  }
];
