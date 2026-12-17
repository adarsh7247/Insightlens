import type { TableData } from "@/lib/api";

export default function DataTable({ data }: { data: TableData }) {
  return (
    <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-gray-200 px-5 py-3">
        <h2 className="font-semibold text-gray-900">Jawab</h2>
        <span className="text-xs text-gray-500">
          {data.rows.length} rows mile
        </span>
      </div>
      <div className="max-h-96 overflow-auto">
        <table className="w-full text-left text-sm">
          <thead className="sticky top-0 bg-gray-50 text-gray-600">
            <tr>
              {data.columns.map((c) => (
                <th key={c} className="px-5 py-3 font-medium">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.rows.map((row, i) => (
              <tr
                key={i}
                className={`border-t border-gray-100 hover:bg-emerald-50/40 ${
                  i % 2 === 1 ? "bg-gray-50/60" : ""
                }`}
              >
                {data.columns.map((c) => (
                  <td key={c} className="px-5 py-2.5 text-gray-800">
                    {row[c] === null ? "—" : String(row[c])}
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