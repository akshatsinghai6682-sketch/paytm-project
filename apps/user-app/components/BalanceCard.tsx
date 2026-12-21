import { rupees } from "../app/lib/format";

export const BalanceCard = ({ amount, locked }: {
    amount: number;
    locked: number;
}) => {
    return <div className="relative overflow-hidden rounded-[2rem] bg-ink-900 p-7 text-white sm:p-8">
        <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-brand-500/30 blur-3xl" />
        <div className="relative">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-white/60">Wallet balance</div>
            <div className="mt-3 text-4xl font-extrabold tabular-nums tracking-tight sm:text-5xl">
                <span className="text-accent">₹</span>{rupees(amount + locked)}
            </div>
            <div className="mt-6 flex gap-10 text-sm">
                <div>
                    <div className="text-white/60">Available</div>
                    <div className="mt-0.5 font-bold tabular-nums">₹{rupees(amount)}</div>
                </div>
                {locked > 0 && <div>
                    <div className="text-white/60">On hold</div>
                    <div className="mt-0.5 font-bold tabular-nums">₹{rupees(locked)}</div>
                </div>}
            </div>
        </div>
    </div>
}
