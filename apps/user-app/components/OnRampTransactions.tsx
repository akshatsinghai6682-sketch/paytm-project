import { Card } from "@repo/ui/card"

const statusPill: Record<string, string> = {
    Success: "bg-brand-100 text-brand-800",
    Processing: "bg-amber-100 text-amber-800",
    Failure: "bg-red-100 text-red-700"
};

export const OnRampTransactions = ({
    transactions
}: {
    transactions: {
        time: Date,
        amount: number,
        status: string,
        provider: string
    }[]
}) => {
    if (!transactions.length) {
        return <Card title="Recent Transactions">
            <div className="py-10 text-center text-sm text-ink-500">
                No recent transactions
            </div>
        </Card>
    }
    return <Card title="Recent Transactions">
        <div className="divide-y divide-line">
            {transactions.map((t, i) => <div key={i} className="flex items-center justify-between gap-4 py-4">
                <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-surface text-xs font-extrabold text-ink-900">
                        {t.provider.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                        <div className="text-sm font-bold text-ink-900">
                            Added from {t.provider}
                        </div>
                        <div className="mt-0.5 text-xs text-ink-500">
                            {t.time.toDateString()}
                        </div>
                    </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                    <div className={`font-extrabold tabular-nums ${t.status === "Success" ? "text-brand-700" : "text-ink-500"}`}>
                        +₹{(t.amount / 100).toLocaleString("en-IN")}
                    </div>
                    <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${statusPill[t.status] || ""}`}>
                        {t.status}
                    </span>
                </div>
            </div>)}
        </div>
    </Card>
}