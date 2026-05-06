import OpenAI from "openai";

/**
 * DeepSeek API client — OpenAI-compatible wrapper.
 *
 * Uses the OpenAI SDK with DeepSeek's base URL.
 * Gracefully returns null when no API key is configured.
 */

let _client: OpenAI | null = null;

/**
 * Check if the DeepSeek API key is configured.
 */
export function isDeepSeekConfigured(): boolean {
  return !!process.env.DEEPSEEK_API_KEY;
}

/**
 * Create or return the cached DeepSeek client.
 * Returns null if no API key is set.
 */
export function getDeepSeekClient(): OpenAI | null {
  if (!isDeepSeekConfigured()) {
    console.warn(
      "⚠️  DEEPSEEK_API_KEY not set — AI features are disabled.\n" +
        "   Set it in .env to enable AI analysis.",
    );
    return null;
  }

  if (!_client) {
    _client = new OpenAI({
      apiKey: process.env.DEEPSEEK_API_KEY,
      baseURL: process.env.DEEPSEEK_BASE_URL,
    });
  }

  return _client;
}

/**
 * Get the configured model name.
 */
export function getModelName(): string {
  return process.env.DEEPSEEK_MODEL || "deepseek-v4-flash";
}

/**
 * Send a chat completion request to DeepSeek.
 * Returns null if the API key is not configured.
 */
export async function chatCompletion(
  systemPrompt: string,
  userPrompt: string,
  options?: {
    model?: string;
    temperature?: number;
    maxTokens?: number;
  },
): Promise<string | null> {
  const client = getDeepSeekClient();
  if (!client) return null;

  try {
    const response = await client.chat.completions.create({
      model: options?.model || getModelName(),
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: options?.temperature ?? 0.3,
      max_tokens: options?.maxTokens ?? 4096,
    });

    return response.choices[0]?.message?.content || null;
  } catch (error) {
    console.error("❌ DeepSeek API error:", error);
    return null;
  }
}
