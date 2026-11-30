export type Tone = "professional" | "friendly" | "concise";

export function buildPrompt(text: string, tone: Tone): string {
  return `Improve the following text using a ${tone} tone.
Preserve the original meaning.
Return only the improved text without explanations.

Text:
${text}`;
}