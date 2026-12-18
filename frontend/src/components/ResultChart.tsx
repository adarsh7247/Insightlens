"use client";

import { useState } from "react";
import {
    Area,
    AreaChart,
    Bar,
    BarChart,
    CartesianGrid,
    Cell,
    LabelList,
    Legend,
    Pie,
    PieChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";

import type { TableData } from "@/lib/api";

// The three chart types the user can switch between.
type ChartType = "bar" | "line" | "pie";

// Muted professional palette, no rainbow colours.
const COLORS = [
    "#047857",
    "#10b981",
    "#34d399",
    "#6ee7b7",
    "#0f766e",
    "#14b8a6",
    "#99f6e4",
    "#d1fae5",
];

// Advanced chart with bar, line and pie views plus an insight line.
export default function ResultChart({ data }: { data: TableData }) {
    // Remember which chart type is selected.
    const [type, setType] = useState<ChartType>("bar");

    // A chart only makes sense with exactly two columns.
    if (data.columns.length !== 2) return null;

    // First column is the label, second column is the number.
    const [labelCol, valueCol] = data.columns;

    // Keep only rows with a real number. Empty values are not zero,
    // so they must not enter the chart.
    const points = data.rows
        .filter((row) => row[valueCol] !== null && row[valueCol] !== "")
        .map((row) => ({
            label: String(row[labelCol]),
            value: Number(row[valueCol]),
        }))
        .filter((p) => Number.isFinite(p.value))
        .sort((a, b) => b.value - a.value);

    // Too few or too many points look bad, so hide the chart.
    if (points.length < 2 || points.length > 15) return null;

    // Total of all values, used for percentages.
    const total = points.reduce((sum, p) => sum + p.value, 0);

    // The biggest entry, used in the insight line.
    const top = points[0];
    const topShare = total ? ((top.value / total) * 100).toFixed(1) : "0";

    // Shared style for both axes.
    const axisProps = {
        tick: { fontSize: 12, fill: "#6b7280" },
        axisLine: false,
        tickLine: false,
    } as const;

    return (
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            {/* Header: title, total and chart type buttons. */}
            <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-sm font-semibold text-gray-900">
                    {valueCol} by {labelCol}
                </h3>
                <div className="flex items-center gap-3">
                    <span className="text-xs text-gray-400">
                        Total {total.toLocaleString("en-IN")}
                    </span>
                    <div className="flex rounded-lg border border-gray-200 p-0.5">
                        {(["bar", "line", "pie"] as ChartType[]).map((t) => (
                            <button
                                key={t}
                                onClick={() => setType(t)}
                                className={`rounded-md px-3 py-1 text-xs font-medium capitalize ${type === t
                                        ? "bg-emerald-700 text-white"
                                        : "text-gray-600 hover:bg-gray-50"
                                    }`}
                            >
                                {t}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Chart area: one of the three chart types. */}
            <ResponsiveContainer width="100%" height={330}>
                {type === "bar" ? (
                    <BarChart
                        data={points}
                        margin={{ top: 24, right: 12, left: 0, bottom: 4 }}
                    >
                        <CartesianGrid
                            strokeDasharray="3 3"
                            vertical={false}
                            stroke="#e5e7eb"
                        />
                        <XAxis
                            dataKey="label"
                            {...axisProps}
                            interval={0}
                            angle={points.length > 6 ? -20 : 0}
                            textAnchor={points.length > 6 ? "end" : "middle"}
                            height={points.length > 6 ? 56 : 30}
                        />
                        <YAxis
                            {...axisProps}
                            tickFormatter={(v: number) => v.toLocaleString("en-IN")}
                        />
                        <Tooltip
                            formatter={(value) => [
                                Number(value).toLocaleString("en-IN"),
                                valueCol,
                            ]}
                            cursor={{ fill: "#f3f4f6" }}
                        />
                        <Bar dataKey="value" radius={[6, 6, 0, 0]} maxBarSize={56}>
                            {points.map((p, i) => (
                                <Cell
                                    key={p.label}
                                    fill={i === 0 ? "#047857" : "#10b981"}
                                />
                            ))}
                            <LabelList
                                dataKey="value"
                                position="top"
                                formatter={(v) => Number(v).toLocaleString("en-IN")}
                                style={{ fontSize: 12, fill: "#374151", fontWeight: 600 }}
                            />
                        </Bar>
                    </BarChart>
                ) : type === "line" ? (
                    <AreaChart
                        data={points}
                        margin={{ top: 24, right: 12, left: 0, bottom: 4 }}
                    >
                        <CartesianGrid
                            strokeDasharray="3 3"
                            vertical={false}
                            stroke="#e5e7eb"
                        />
                        <XAxis
                            dataKey="label"
                            {...axisProps}
                            interval={0}
                            angle={points.length > 6 ? -20 : 0}
                            textAnchor={points.length > 6 ? "end" : "middle"}
                            height={points.length > 6 ? 56 : 30}
                        />
                        <YAxis
                            {...axisProps}
                            tickFormatter={(v: number) => v.toLocaleString("en-IN")}
                        />
                        <Tooltip
                            formatter={(value) => [
                                Number(value).toLocaleString("en-IN"),
                                valueCol,
                            ]}
                        />
                        <Area
                            type="monotone"
                            dataKey="value"
                            stroke="#047857"
                            strokeWidth={2.5}
                            fill="#10b981"
                            fillOpacity={0.15}
                            dot={{ r: 4, fill: "#047857" }}
                            activeDot={{ r: 6 }}
                        />
                    </AreaChart>
                ) : (
                    <PieChart>
                        <Tooltip
                            formatter={(value, name) => [
                                `${Number(value).toLocaleString("en-IN")} (${total
                                    ? ((Number(value) / total) * 100).toFixed(1)
                                    : 0
                                }%)`,
                                name,
                            ]}
                        />
                        <Legend />
                        <Pie
                            data={points}
                            dataKey="value"
                            nameKey="label"
                            innerRadius={70}
                            outerRadius={115}
                            paddingAngle={2}
                        >
                            {points.map((p, i) => (
                                <Cell key={p.label} fill={COLORS[i % COLORS.length]} />
                            ))}
                        </Pie>
                    </PieChart>
                )}
            </ResponsiveContainer>

            {/* Insight line: the biggest entry and its share. */}
            <p className="mt-2 border-t border-gray-100 pt-3 text-sm text-gray-600">
                <span className="font-semibold text-gray-900">{top.label}</span> is
                the highest with {top.value.toLocaleString("en-IN")}, which is{" "}
                {topShare}% of the total.
            </p>
        </div>
    );
}