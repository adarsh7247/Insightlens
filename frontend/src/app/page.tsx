"use client";

import { useState } from "react";

type UploadResult = {
  filename: string;
  rows: number;
  columns: string[];
  preview: Record<string, string | number>[];
};

export default function Home() {
  const [result, setResult] = useState<UploadResult | null>(null);
  const [error, setError] = useState("");

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError("");
    const form = new FormData();
    form.append("file", file);
    try {
      const res = await fetch("http://127.0.0.1:8000/upload", {
        method: "POST",
        body: form,
      });
      if (!res.ok) throw new Error();
      setResult(await res.json());
    } catch {
      setError("Upload nahi hua, backend chal raha hai kya check karo");
    }
  }

  return (
    <main className="flex min-h-screen flex-col items-center gap-6 p-10">
      <h1 className="text-4xl font-bold">InsightLens</h1>
      <p>Apna CSV upload karo, data yahi dikhega</p>
      <input type="file" accept=".csv" onChange={handleFile} />
      {error && <p className="text-red-500">{error}</p>}
      {result && (
        <div className="w-full max-w-3xl">
          <p className="mb-2">
            {result.filename} — {result.rows} rows, {result.columns.length} columns
          </p>
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr>
                {result.columns.map((c) => (
                  <th key={c} className="border px-2 py-1 text-left">{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {result.preview.map((row, i) => (
                <tr key={i}>
                  {result.columns.map((c) => (
                    <td key={c} className="border px-2 py-1">{String(row[c])}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}