"use client";

import { useState } from "react";

// The two ways to ask: plain language through AI, or direct SQL.
export type QueryMode = "ai" | "sql";

// Example questions for AI mode.
const AI_EXAMPLES = [
  "How many orders were delivered?",
  "How many payments were made by each payment method?",
  "What is the highest payment value?",
];

// Example queries for SQL mode.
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
  const [mode, setMode] = useState<QueryMode>("ai");
  const [text, setText] = useState(AI_EXAMPLES[0]);
  const examples = mode === "ai" ? AI_EXAMPLES : SQL_EXAMPLES;

  // Switch mode and reset the text to the first example.
  function switchMode(next: QueryMode) {
    setMode(next);
    setText(next === "ai" ? AI_EXAMPLES[0] : SQL_EXAMPLES[0]);
  }

  return (
    <section className="flex h-full flex-col rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-gray-900">2. Ask a question</h2>
        <div className="flex rounded-lg bg-gray-100 p-1 text-xs font-medium">
          <button
            onClick={() => switchMode("ai")}
            className={`rounded-md px-3 py-1.5 transition ${mode === "ai"
              ? "bg-white text-gray-900 shadow-sm"
              : "text-gray-500"
              }`}
          >
            Ask AI          </button>
          <button
            onClick={() => switchMode("sql")}
            className={`rounded-md px-3 py-1.5 transition ${mode === "sql"
              ? "bg-white text-gray-900 shadow-sm"
              : "text-gray-500"
              }`}
          >
            SQL
          </button>
        </div>
      </div>
      <p className="mt-1 text-sm text-gray-500">
        {mode === "ai"
          ? "Ask in your own language, AI will write the SQL"
          : "Write SQL directly, no AI needed"}
      </p>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={4}
        className={`mt-4 w-full rounded-lg border border-gray-300 bg-gray-50 p-3 text-sm text-gray-900 outline-none focus:border-emerald-600 focus:bg-white ${mode === "sql" ? "font-mono" : ""
          }`}
        placeholder={
          mode === "ai"
            ? "How many orders were delivered?"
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
        {loading ? "Loading answer..." : "Get answer"}
      </button>
    </section>
  );
}