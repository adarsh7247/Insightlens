"use client";

import { useState } from "react";

// Example big questions for the agent.
const AGENT_EXAMPLES = [
    "Order delivery ki halat kaisi hai, pata karo",
    "Customer order ka pura haal batao",
];

// Box for asking the agent one big question.
export default function AgentBox({
    onAsk,
    loading,
}: {
    onAsk: (text: string) => void;
    loading: boolean;
}) {
    const [text, setText] = useState(AGENT_EXAMPLES[0]);

    return (
        <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <h2 className="font-semibold text-gray-900">3. Ask the Agent</h2>
            <p className="mt-1 text-sm text-gray-500">
                Ask a big question, the agent plans, checks the data step by
                step, and writes a report
            </p>
            <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={3}
                className="mt-4 w-full rounded-lg border border-gray-300 bg-gray-50 p-3 text-sm text-gray-900 outline-none focus:border-emerald-600 focus:bg-white"
                placeholder={AGENT_EXAMPLES[0]}
            />
            <div className="mt-3 flex flex-wrap gap-2">
                {AGENT_EXAMPLES.map((ex) => (
                    <button
                        key={ex}
                        onClick={() => setText(ex)}
                        className="max-w-full truncate rounded-full border border-gray-200 px-3 py-1 text-xs text-gray-600 transition hover:border-emerald-500 hover:text-emerald-700"
                    >
                        {ex}
                    </button>
                ))}
            </div>
            <div className="mt-4 flex justify-end">
                <button
                    onClick={() => onAsk(text)}
                    disabled={loading}
                    className="rounded-lg bg-emerald-600 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-emerald-700 disabled:opacity-50"
                >
                    {loading ? "Agent is working..." : "Run agent"}
                </button>
            </div>
        </section>
    );
}