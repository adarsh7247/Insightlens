"use client";

import type { TableData } from "@/lib/api";

// Format a cell value: commas for whole numbers, 2 decimals otherwise.
function formatCell(value: string | number | null): string {
  if (value === null) return "—";
  if (typeof value === "number") {
    return Number.isInteger(value)
      ? value.toLocaleString("en-IN")
      : value.toLocaleString("en-IN", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        });
  }
  return value;
}

// Answer table with a download button.
export default function DataTable({ data }: { data: TableData }) {
  // Turn the table into a CSV file and download it.
  function downloadCsv() {
    const lines = [
      data.columns.join(","),
      ...data.rows.map((row) =>
        data.columns
          .map((column) => `"${String(row[column] ?? "").replaceAll('"', '""')}"`)
          .join(","),
      ),
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "insightlens-answer.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="flex items-center justify-between px-5 py-4">
        <h2 className="font-semibold text-gray-900">Answer</h2>
        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-400">
            {data.rows.length} {data.rows.length === 1 ? "row" : "rows"}
          </span>
          <button
            onClick={downloadCsv}
            className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-700 transition hover:border-emerald-500 hover:text-emerald-700"
          >
            Download CSV
          </button>
        </div>
      </div>
      <div className="max-h-96 overflow-auto">
        <table className="w-full text-left text-sm">
          <thead className="sticky top-0 bg-gray-50">
            <tr>
              {data.columns.map((column) => (
                <th
                  key={column}
                  className="px-5 py-3 font-medium whitespace-nowrap text-gray-500"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.rows.map((row, index) => (
              <tr
                key={index}
                className="border-t border-gray-100 transition hover:bg-gray-50"
              >
                {data.columns.map((column) => (
                  <td
                    key={column}
                    className="px-5 py-3 whitespace-nowrap text-gray-800"
                  >
                    {formatCell(row[column])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}