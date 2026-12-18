// One uploaded file with its table information.
export type FileInfo = {
    filename: string;
    table: string;
    rows: number;
    columns: string[];
};

// Uploaded files shown in the left sidebar.
export default function StatsBar({ files }: { files: FileInfo[] }) {
    return (
        <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
                <h2 className="font-semibold text-gray-900">Your data</h2>
                <span className="text-xs text-gray-400">
                    {files.length} {files.length === 1 ? "file" : "files"}
                </span>
            </div>

            {files.length === 0 ? (
                <p className="mt-3 text-sm text-gray-400">Waiting for file</p>
            ) : (
                <div className="mt-4 space-y-4">
                    {files.map((file) => (
                        <div
                            key={file.table}
                            className="border-b border-gray-100 pb-4 last:border-0 last:pb-0"
                        >
                            {/* File name, table name, and row count. */}
                            <div className="flex items-center justify-between gap-2">
                                <p className="truncate text-sm font-medium text-gray-900">
                                    {file.filename}
                                </p>
                                <span className="shrink-0 text-xs text-emerald-700">
                                    Data ready
                                </span>
                            </div>
                            <p className="mt-1 text-xs text-gray-500">
                                Table: <span className="font-mono">{file.table}</span> ·{" "}
                                {file.rows.toLocaleString("en-IN")} rows ·{" "}
                                {file.columns.length} columns
                            </p>

                            {/* Column names, so the user knows what can be asked. */}
                            <div className="mt-2 flex flex-wrap gap-1.5">
                                {file.columns.map((column) => (
                                    <span
                                        key={column}
                                        className="rounded-md bg-gray-100 px-2 py-1 font-mono text-xs text-gray-700"
                                    >
                                        {column}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}