import { GoogleGenAI } from "@google/genai";
import { buildPrompt} from "@/lib/prompt";
import {Tone} from "@/types/Tone";

const validTones: Tone[] = [
  "professional",
  "friendly",
  "concise",
];

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const text = body.text;
    const tone = body.tone;

    if (typeof text !== "string" || !text.trim()) {
      return Response.json(
        { error: "Text is required." },
        { status: 400 }
      );
    }

    if (text.length > 5000) {
      return Response.json(
        { error: "Text cannot exceed 5000 characters." },
        { status: 400 }
      );
    }

    if (!validTones.includes(tone)) {
      return Response.json(
        { error: "Invalid writing tone." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return Response.json(
        { error: "AI API key is not configured." },
        { status: 500 }
      );
    }

    const ai = new GoogleGenAI({ apiKey });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: buildPrompt(text, tone),
    });

    const result = response.text;

    if (!result) {
      return Response.json(
        { error: "AI returned an empty response." },
        { status: 502 }
      );
    }

    return Response.json({ result });
  } catch (error) {
    console.error("AI request failed:", error);

    return Response.json(
      { error: "Unable to generate text. Please try again." },
      { status: 500 }
    );
  }
}