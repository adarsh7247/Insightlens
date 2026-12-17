import type { TableData } from "@/lib/api";

// Bar chart for results like: status | total (one label, one number).
export default function ResultChart({ data }: { data: TableData }) {
  // Chart only makes sense with exactly 2 columns.
  if (data.columns.length !== 2) return null;

  const [labelCol, valueCol] = data.columns;

  // Keep only rows where the second column is a number.
  const points = data.rows
    .map((row) => ({ label: String(row[labelCol]), value: Number(row[valueCol]) }))
    .filter((p) => Number.isFinite(p.value));

  // Too few or too many bars look bad, so skip the chart.
  if (points.length < 2 || points.length > 15) return null;

  const max = Math.max(...points.map((p) => p.value));

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <h3 className="mb-4 text-sm font-semibold text-gray-900">
        {valueCol} by {labelCol}
      </h3>
      <div className="space-y-2">
        {points.map((p) => (
          <div key={p.label} className="flex items-center gap-3 text-sm">
            <span className="w-28 shrink-0 truncate text-gray-600">{p.label}</span>
            <div className="h-5 flex-1 rounded bg-gray-100">
              <div
                className="h-5 rounded bg-emerald-600"
                style={{ width: `${max ? (p.value / max) * 100 : 0}%` }}
              />
            </div>
            <span className="w-16 shrink-0 text-right font-medium text-gray-900">
              {p.value.toLocaleString("en-IN")}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}