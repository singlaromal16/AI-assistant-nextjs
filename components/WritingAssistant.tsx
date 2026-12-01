"use client";

import { useState } from "react";
import {Tone} from "@/types/Tone"

export default function WritingAssistant() {
  const [text, setText] = useState("");
  const [tone, setTone] = useState<Tone>("professional");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleImprove() {
    setError("");
    setResult("");

    if (!text.trim()) {
      setError("Please enter some text.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/improve", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text, tone }),
      });

      console.log(response);

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setResult(data.result);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to improve text."
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleCopy() {
    if (!result) return;

    try {
      await navigator.clipboard.writeText(result);
    } catch {
      setError("Unable to copy text.");
    }
  }

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Next AI Assistant
          </h1>

          <p className="mt-3 text-slate-600">
            Turn your rough text into clear and professional writing.
          </p>
        </header>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <label
            htmlFor="inputText"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Your text
          </label>

          <textarea
            id="inputText"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter your text here..."
            rows={6}
            maxLength={5000}
            className="w-full resize-y rounded-xl border border-slate-300 p-4 text-slate-800 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />

          <div className="mt-2 flex justify-end">
            <span className="text-xs text-slate-500">
              {text.length}/5000
            </span>
          </div>

          <label
            htmlFor="tone"
            className="mb-2 mt-5 block text-sm font-medium text-slate-700"
          >
            Select writing tone
          </label>

          <select
            id="tone"
            value={tone}
            onChange={(e) => setTone(e.target.value as Tone)}
            className="w-full rounded-xl border border-slate-300 bg-white p-3 text-slate-700 outline-none focus:border-indigo-500"
          >
            <option value="professional">Professional</option>
            <option value="friendly">Friendly</option>
            <option value="concise">Concise</option>
          </select>

          <button
            onClick={handleImprove}
            disabled={loading}
            className="mt-6 w-full rounded-xl bg-indigo-600 px-5 py-3 font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Improving text..." : "Improve Text"}
          </button>

          {error && (
            <p
              role="alert"
              className="mt-4 text-sm text-red-600"
            >
              {error}
            </p>
          )}
        </section>

        {result && (
          <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-semibold text-slate-900">
                Improved Text
              </h2>

              <button
                onClick={handleCopy}
                className="rounded-lg bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200"
              >
                Copy
              </button>
            </div>

            <div className="mt-4 whitespace-pre-wrap text-slate-700">
              {result}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}