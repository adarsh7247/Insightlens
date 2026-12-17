"use client";

import { useState } from "react";

export type QueryMode = "hinglish" | "sql";

const HINGLISH_EXAMPLES = [
  "kitne order delivered hue?",
  "har payment method se kitne payment hue?",
  "sabse zyada payment value kitni hai?",
];

const SQL_EXAMPLES = [
  "SELECT order_status, COUNT(*) AS total FROM data GROUP BY order_status",
  "SELECT * FROM data LIMIT 5",
  "SELECT COUNT(*) AS total_orders FROM data",
];

export default function QueryBox({
  onAsk,
  loading,
}: {
  onAsk: (text: string, mode: QueryMode) => void;
  loading: boolean;
}) {
  const [mode, setMode] = useState<QueryMode>("hinglish");
  const [text, setText] = useState(HINGLISH_EXAMPLES[0]);
  const examples = mode === "hinglish" ? HINGLISH_EXAMPLES : SQL_EXAMPLES;

  function switchMode(next: QueryMode) {
    setMode(next);
    setText(next === "hinglish" ? HINGLISH_EXAMPLES[0] : SQL_EXAMPLES[0]);
  }

  return (
    <section className="flex h-full flex-col rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-gray-900">2. Sawal pucho</h2>
        <div className="flex rounded-lg bg-gray-100 p-1 text-xs font-medium">
          <button
            onClick={() => switchMode("hinglish")}
            className={`rounded-md px-3 py-1.5 transition ${
              mode === "hinglish"
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-500"
            }`}
          >
            Hinglish
          </button>
          <button
            onClick={() => switchMode("sql")}
            className={`rounded-md px-3 py-1.5 transition ${
              mode === "sql"
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-500"
            }`}
          >
            SQL
          </button>
        </div>
      </div>
      <p className="mt-1 text-sm text-gray-500">
        {mode === "hinglish"
          ? "Apni bhasha me pucho, AI SQL bana dega"
          : "Seedha SQL likho, AI ki zaroorat nahi"}
      </p>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={4}
        className={`mt-4 w-full rounded-lg border border-gray-300 bg-gray-50 p-3 text-sm text-gray-900 outline-none focus:border-emerald-600 focus:bg-white ${
          mode === "sql" ? "font-mono" : ""
        }`}
        placeholder={
          mode === "hinglish"
            ? "kitne order delivered hue?"
            : "SELECT * FROM data LIMIT 5"
        }
      />
      <div className="mt-3 flex flex-wrap gap-2">
        {examples.map((ex) => (
          <button
            key={ex}
            onClick={() => setText(ex)}
            className="max-w-full truncate rounded-full border border-gray-200 px-3 py-1 text-xs text-gray-600 transition hover:border-emerald-500 hover:text-emerald-700"
          >
            {ex}
          </button>
        ))}
      </div>
      <button
        onClick={() => onAsk(text, mode)}
        disabled={loading}
        className="mt-4 self-end rounded-lg bg-emerald-600 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-emerald-700 disabled:opacity-50"
      >
        {loading ? "Jawab aa raha hai..." : "Jawab lao"}
      </button>
    </section>
  );
}