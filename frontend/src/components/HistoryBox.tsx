// One past question with the mode it was asked in.
export type HistoryItem = { text: string; mode: "ai" | "sql" | "agent" };

// Past questions. Clicking one runs it again.
export default function HistoryBox({
    items,
    onPick,
}: {
    items: HistoryItem[];
    onPick: (item: HistoryItem) => void;
}) {
    return (
        <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <h2 className="font-semibold text-gray-900">Recent questions</h2>
            {items.length === 0 ? (
                <p className="mt-3 text-sm text-gray-400">
                    Questions you ask will appear here
                </p>
            ) : (
                <ul className="mt-3 space-y-1">
                    {items.map((item, index) => (
                        <li key={`${item.text}-${index}`}>
                            <button
                                onClick={() => onPick(item)}
                                className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-sm text-gray-700 transition hover:bg-gray-50 hover:text-emerald-700"
                            >
                                <span className="shrink-0 rounded bg-gray-100 px-1.5 py-0.5 text-[10px] font-semibold tracking-wide text-gray-500 uppercase">
                                    {item.mode === "ai" ? "AI" : item.mode}
                                </span>
                                <span className="truncate">{item.text}</span>
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}