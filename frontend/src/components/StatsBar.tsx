// File information shown in the left sidebar.
type Props = { filename: string; rows: number; columns: string[] } | null;

export default function StatsBar({ data }: { data: Props }) {
    // The file facts, one below another.
    const stats = [
        { label: "File", value: data ? data.filename : "—" },
        {
            label: "Total rows",
            value: data ? data.rows.toLocaleString("en-IN") : "—",
        },
        { label: "Columns", value: data ? String(data.columns.length) : "—" },
        { label: "Status", value: data ? "Data ready" : "Waiting for file" },
    ];

    return (
        <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <h2 className="font-semibold text-gray-900">Your data</h2>
            <dl className="mt-4 space-y-3">
                {stats.map((stat) => (
                    <div
                        key={stat.label}
                        className="flex items-center justify-between border-b border-gray-100 pb-3 last:border-0 last:pb-0"
                    >
                        <dt className="text-sm text-gray-500">{stat.label}</dt>
                        <dd
                            className={`max-w-36 truncate text-sm font-medium ${stat.label === "Status" && data
                                    ? "text-emerald-700"
                                    : "text-gray-900"
                                }`}
                        >
                            {stat.value}
                        </dd>
                    </div>
                ))}
            </dl>

            {/* Column names, so the user knows what can be asked. */}
            {data && (
                <div className="mt-5">
                    <p className="text-xs font-medium tracking-wide text-gray-400 uppercase">
                        Columns in this file
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                        {data.columns.map((column) => (
                            <span
                                key={column}
                                className="rounded-md bg-gray-100 px-2 py-1 font-mono text-xs text-gray-700"
                            >
                                {column}
                            </span>
                        ))}
                    </div>
                </div>
            )}
        </section>
    );
}