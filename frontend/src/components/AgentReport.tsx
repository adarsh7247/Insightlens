"use client";

import ResultChart from "@/components/ResultChart";
import type { AgentResult, TableData } from "@/lib/api";

// Format a value for display: commas and 2 decimals for long numbers.
function formatValue(value: string | number | null): string {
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

// Turn one step result into table shape, so the chart can use it.
function stepTable(rows: Record<string, string | number | null>[]): TableData {
    return {
        columns: rows.length > 0 ? Object.keys(rows[0]) : [],
        rows,
    };
}

// Shows the agent plan, each step with its result and chart,
// and the final report written by the AI.
export default function AgentReport({ data }: { data: AgentResult }) {
    // Remove markdown stars the AI sometimes adds to the report.
    const cleanReport = data.report.replace(/\*\*/g, "");

    // Download the full report as a text file.
    function downloadReport() {
        const lines = [
            "InsightLens Agent Report",
            "",
            "Plan:",
            ...data.plan.map((item, index) => `${index + 1}. ${item}`),
            "",
        ];
        data.steps.forEach((step, index) => {
            lines.push(`Step ${index + 1}. ${step.question}`);
            lines.push(`SQL: ${step.sql}`);
            if (step.error) {
                lines.push(`Error: ${step.error}`);
            } else {
                step.rows.forEach((row) => {
                    lines.push(
                        Object.entries(row)
                            .map(([key, value]) => `${key}: ${formatValue(value)}`)
                            .join("  ·  "),
                    );
                });
            }
            lines.push("");
        });
        lines.push("Summary:");
        lines.push(cleanReport);

        const blob = new Blob([lines.join("\n")], { type: "text/plain" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "insightlens-agent-report.txt";
        link.click();
        URL.revokeObjectURL(url);
    }

    return (
        <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
                <h2 className="font-semibold text-gray-900">Agent report</h2>
                <button
                    onClick={downloadReport}
                    className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-700 transition hover:border-emerald-500 hover:text-emerald-700"
                >
                    Download report
                </button>
            </div>

            {/* The plan the agent made before running anything. */}
            <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm text-gray-600">
                {data.plan.map((item) => (
                    <li key={item}>{item}</li>
                ))}
            </ol>

            {/* One card per step: question, result, and chart. */}
            <div className="mt-5 space-y-4">
                {data.steps.map((step, index) => (
                    <div
                        key={step.question}
                        className="rounded-lg border border-gray-200 bg-gray-50 p-4"
                    >
                        <p className="text-sm font-medium text-gray-900">
                            Step {index + 1}. {step.question}
                        </p>

                        {/* SQL stays hidden until the user asks to see it. */}
                        <details className="mt-2">
                            <summary className="cursor-pointer text-xs font-medium text-gray-400 transition hover:text-emerald-700">
                                Show SQL
                            </summary>
                            <p className="mt-1 break-all font-mono text-xs text-gray-500">
                                {step.sql}
                            </p>
                        </details>

                        {step.error ? (
                            <p className="mt-2 text-sm text-red-600">{step.error}</p>
                        ) : (
                            <>
                                <div className="mt-3 space-y-1 text-sm text-gray-700">
                                    {step.rows.map((row, rowIndex) => (
                                        <p key={rowIndex}>
                                            {Object.entries(row)
                                                .map(
                                                    ([key, value]) => `${key}: ${formatValue(value)}`,
                                                )
                                                .join("  ·  ")}
                                        </p>
                                    ))}
                                </div>
                                {/* Chart for this step, when the result fits a chart. */}
                                <div className="mt-3">
                                    <ResultChart data={stepTable(step.rows)} />
                                </div>
                            </>
                        )}
                    </div>
                ))}
            </div>

            {/* The final report joining all the findings. */}
            <div className="mt-5 rounded-lg border border-emerald-200 bg-emerald-50 p-4">
                <p className="text-sm font-medium text-emerald-900">Summary</p>
                <p className="mt-1 whitespace-pre-line text-sm text-emerald-900">
                    {cleanReport}
                </p>
            </div>
        </section>
    );
}