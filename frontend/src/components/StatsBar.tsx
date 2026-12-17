// Information about the uploaded file, or null before upload.
type Props = {
    filename: string;
    rows: number;
    columns: number;
} | null;

export default function StatsBar({ data }: { data: Props }) {
    // The four stat cards shown above the upload and question boxes.
    const stats = [
        { label: "File", value: data ? data.filename : "—" },
        { label: "Total rows", value: data ? data.rows.toLocaleString("en-IN") : "—" },
        { label: "Columns", value: data ? String(data.columns) : "—" },
        { label: "Status", value: data ? "Data ready" : "Waiting for file" },
    ];

    return (
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {stats.map((s) => (
                <div
                    key={s.label}
                    className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm"
                >
                    <p className="text-xs font-medium tracking-wide text-gray-500 uppercase">
                        {s.label}
                    </p>
                    <p className="mt-1 truncate text-lg font-semibold text-gray-900">
                        {s.value}
                    </p>
                </div>
            ))}
        </div>
    );
}