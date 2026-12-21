"use client";

import { useState } from "react";
import { Card } from "@repo/ui/card";

export type Activity = {
    title: string;
    time: number;
    amount: number;
    sign: "+" | "-";
    status: string;
    type: "added" | "sent" | "received";
};

const pill: Record<string, string> = {
    Success: "bg-brand-100 text-brand-800",
    Processing: "bg-amber-100 text-amber-800",
    Failure: "bg-red-100 text-red-700"
};

const filters = [
    { key: "all", label: "All" },
    { key: "added", label: "Added" },
    { key: "sent", label: "Sent" },
    { key: "received", label: "Received" }
] as const;

const rupees = (paise: number) => (paise / 100).toLocaleString("en-IN");

export const TransactionsList = ({ items }: { items: Activity[] }) => {
    const [filter, setFilter] = useState<string>("all");
    const [query, setQuery] = useState("");

    const visible = items.filter(a =>
        (filter === "all" || a.type === filter) &&
        a.title.toLowerCase().includes(query.toLowerCase())
    );

    const exportCsv = () => {
        const rows = [
            ["Date", "Description", "Type", "Status", "Amount (INR)"],
            ...visible.map(a => [
                new Date(a.time).toDateString(),
                a.title,
                a.type,
                a.status,
                `${a.sign}${a.amount / 100}`
            ])
        ];
        const csv = rows.map(r => r.map(c => `"${c}"`).join(",")).join("\n");
        const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
        const link = document.createElement("a");
        link.href = url;
        link.download = "transactions.csv";
        link.click();
        URL.revokeObjectURL(url);
    };

    return <Card title="All activity">
        <div className="flex flex-wrap items-center justify-between gap-3 pt-5">
            <div className="flex gap-2 flex-wrap">
                {filters.map(f => (
                    <button
                        key={f.key}
                        onClick={() => setFilter(f.key)}
                        className={`rounded-full border px-4 py-2 text-sm font-bold transition ${
                            filter === f.key
                                ? "border-ink-900 bg-ink-900 text-white"
                                : "border-line bg-white text-ink-500 hover:border-ink-900 hover:text-ink-900"
                        }`}>
                        {f.label}
                    </button>
                ))}
            </div>
            <button
                onClick={exportCsv}
                className="rounded-full border border-ink-900/15 px-4 py-2 text-sm font-bold text-ink-900 transition hover:bg-ink-900 hover:text-white">
                Download CSV
            </button>
        </div>

        <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search by name"
            className="mt-5 w-full rounded-2xl border border-line bg-surface px-4 py-3 text-sm font-semibold text-ink-900 placeholder:font-normal placeholder:text-ink-500 focus:border-ink-900 focus:outline-none focus:ring-0"
        />

        {visible.length === 0
            ? <div className="py-12 text-center text-sm text-ink-500">
                No activity matches. Try another filter.
            </div>
            : <div className="mt-2 divide-y divide-line">
                {visible.map((a, i) => (
                    <div key={i} className="flex items-center justify-between gap-4 py-4">
                        <div className="flex items-center gap-3">
                            <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-extrabold ${a.sign === "-" ? "bg-surface text-ink-900" : "bg-brand-100 text-brand-800"}`}>
                                {a.sign === "-" ? "↑" : "↓"}
                            </div>
                            <div>
                                <div className="text-sm font-bold text-ink-900">{a.title}</div>
                                <div className="mt-0.5 text-xs text-ink-500">{new Date(a.time).toDateString()}</div>
                            </div>
                        </div>
                        <div className="flex flex-col items-end gap-1">
                            <div className={`font-extrabold tabular-nums ${a.sign === "-" ? "text-ink-900" : a.status === "Success" ? "text-brand-700" : "text-ink-500"}`}>
                                {a.sign}₹{rupees(a.amount)}
                            </div>
                            <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${pill[a.status] || ""}`}>
                                {a.status}
                            </span>
                        </div>
                    </div>
                ))}
            </div>}
    </Card>
}