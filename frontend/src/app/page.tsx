"use client";

import { useState } from "react";

import DataTable from "@/components/DataTable";
import Header from "@/components/Header";
import QueryBox, { type QueryMode } from "@/components/QueryBox";
import ResultChart from "@/components/ResultChart";
import StatsBar from "@/components/StatsBar";
import UploadBox from "@/components/UploadBox";
import { askQuestion, runQuery, uploadCsv, type TableData } from "@/lib/api";


type FileInfo = { filename: string; rows: number; columns: number };

export default function Home() {
  const [fileInfo, setFileInfo] = useState<FileInfo | null>(null);
  const [table, setTable] = useState<TableData | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [generatedSql, setGeneratedSql] = useState("");

  async function handleFile(file: File) {
    setError("");
    try {
      const result = await uploadCsv(file);
      setFileInfo({
        filename: result.filename,
        rows: result.rows,
        columns: result.columns.length,
      });
      setTable({ columns: result.columns, rows: result.preview });
    } catch {
      setError("Upload nahi hua, backend chal raha hai kya check karo");
    }
  }
  async function handleAsk(text: string, mode: QueryMode) {
    setError("");
    setGeneratedSql("");
    setLoading(true);
    try {
      if (mode === "hinglish") {
        const result = await askQuestion(text);
        setGeneratedSql(result.sql);
        setTable({ columns: result.columns, rows: result.rows });
      } else {
        setTable(await runQuery(text));
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Query nahi chali");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            Apne data se sawal pucho
          </h1>
          <p className="mt-2 max-w-2xl text-gray-500">
            CSV upload karo, sawal likho, aur jawab table me pao. Data
            team ka intezaar khatm.
          </p>
        </div>

        <StatsBar data={fileInfo} />

        <div className="grid gap-6 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <UploadBox onFile={handleFile} />
          </div>
          <div className="lg:col-span-3">
            <QueryBox onAsk={handleAsk} loading={loading} />
          </div>
        </div>
        {generatedSql && (
          <p className="rounded-lg border border-gray-200 bg-white px-4 py-3 font-mono text-xs text-gray-600">
            AI ne SQL banaya: {generatedSql}
          </p>
        )}

        {error && (
          <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </p>
        )}

        {table ? (
          <>
            <ResultChart data={table} />
            <DataTable data={table} />
          </>
        ) : (
          <section className="rounded-xl border border-dashed border-gray-300 bg-white px-6 py-14 text-center">
            <p className="font-medium text-gray-900">Jawab yaha dikhega</p>
            <p className="mt-1 text-sm text-gray-500">
              Pehle CSV upload karo, phir sawal pucho
            </p>
          </section>
        )}

        <footer className="pt-4 text-center text-xs text-gray-400">
          InsightLens — sirf SELECT query chalti hai, data surakshit rehta hai
        </footer>
      </main>
    </div>
  );
}