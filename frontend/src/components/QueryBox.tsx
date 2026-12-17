"use client";

import { useState } from "react";

const EXAMPLES = [
  "SELECT order_status, COUNT(*) AS total FROM data GROUP BY order_status",
  "SELECT * FROM data LIMIT 5",
  "SELECT COUNT(*) AS total_orders FROM data",
];

export default function QueryBox({
  onAsk,
  loading,
}: {
  onAsk: (sql: string) => void;
  loading: boolean;
}) {
  const [sql, setSql] = useState(EXAMPLES[0]);

  return (
    <section className="flex h-full flex-col rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <h2 className="font-semibold text-gray-900">2. Sawal pucho</h2>
      <p className="mt-1 text-sm text-gray-500">
        Abhi SQL me pucho, jald hi Hinglish me bhi chalega
      </p>
      <textarea
        value={sql}
        onChange={(e) => setSql(e.target.value)}
        rows={4}
        className="mt-4 w-full rounded-lg border border-gray-300 bg-gray-50 p-3 font-mono text-sm text-gray-900 outline-none focus:border-emerald-600 focus:bg-white"
        placeholder="SELECT * FROM data LIMIT 5"
      />
      <div className="mt-3 flex flex-wrap gap-2">
        {EXAMPLES.map((ex, i) => (
          <button
            key={ex}
            onClick={() => setSql(ex)}
            className="rounded-full border border-gray-200 px-3 py-1 text-xs text-gray-600 transition hover:border-emerald-500 hover:text-emerald-700"
          >
            Example {i + 1}
          </button>
        ))}
      </div>
      <button
        onClick={() => onAsk(sql)}
        disabled={loading}
        className="mt-4 self-end rounded-lg bg-emerald-600 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-emerald-700 disabled:opacity-50"
      >
        {loading ? "Jawab aa raha hai..." : "Jawab lao"}
      </button>
    </section>
  );
}