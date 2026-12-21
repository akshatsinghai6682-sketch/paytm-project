import Link from "next/link";
import type { ReactNode } from "react";
import { rupees } from "../app/lib/format";

export type Activity = {
    title: string;
    time: Date;
    amount: number;
    sign: "+" | "-";
    status: string;
};

type Props = {
    greeting: string;
    name: string;
    phone: string;
    amount: number;
    totalAdded: number;
    successCount: number;
    pendingCount: number;
    activity: Activity[];
};

const when = (date: Date) =>
    date.toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });

const pill: Record<string, string> = {
    Processing: "bg-amber-100 text-amber-800",
    Failure: "bg-red-100 text-red-700",
};

export function DashboardView({ greeting, name, phone, amount, totalAdded, successCount, pendingCount, activity }: Props) {
    const last4 = phone ? phone.slice(-4) : "0000";

    return <div className="w-full pt-10">
        <header className="mb-8">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-ink-500">Wallet overview</div>
            <h1 className="mt-2 text-4xl font-extrabold leading-[1.05] tracking-tight text-ink-900 sm:text-5xl">
                {greeting}, <span className="font-serif font-normal italic">{name}</span>
            </h1>
        </header>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <section className="relative overflow-hidden rounded-[2rem] bg-ink-900 p-7 text-white sm:p-10 lg:col-span-7">
                <Grid />
                <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full bg-brand-500/30 blur-3xl" />
                <div className="relative flex h-full flex-col">
                    <div className="text-xs font-bold uppercase tracking-[0.2em] text-white/60">Available balance</div>
                    <div className="mt-4 text-5xl font-extrabold tabular-nums leading-none tracking-tight sm:text-7xl">
                        <span className="text-accent">₹</span>{rupees(amount)}
                    </div>
                    <div className="mt-4 text-sm text-white/60">
                        Linked to mobile ending <span className="font-semibold tracking-widest text-white">{last4}</span>
                    </div>
                    <div className="mt-10 flex flex-wrap gap-3 lg:mt-auto lg:pt-10">
                        <Link href="/transfer" className="group inline-flex items-center gap-2 rounded-full bg-accent py-2 pl-5 pr-2 text-sm font-bold text-ink-900 transition hover:bg-white">
                            Add money
                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink-900 text-accent transition group-hover:rotate-45"><ArrowIcon /></span>
                        </Link>
                        <Link href="/p2p" className="group inline-flex items-center gap-2 rounded-full border border-white/25 py-2 pl-5 pr-2 text-sm font-bold text-white transition hover:border-white hover:bg-white hover:text-ink-900">
                            Send money
                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 transition group-hover:rotate-45 group-hover:bg-ink-900 group-hover:text-white"><ArrowIcon /></span>
                        </Link>
                    </div>
                </div>
            </section>

            <section className="relative flex min-h-[300px] items-center justify-center overflow-hidden rounded-[2rem] bg-[#e7e3d6] p-8 lg:col-span-5">
                <div className="absolute h-44 w-72 rotate-[8deg] rounded-3xl border border-ink-900/15 sm:h-48 sm:w-80" />
                <div className="relative flex h-44 w-72 -rotate-[5deg] flex-col justify-between rounded-3xl bg-gradient-to-br from-brand-600 via-brand-800 to-ink-900 p-6 text-white shadow-[0_30px_60px_-20px_rgba(15,35,28,0.55)] sm:h-48 sm:w-80">
                    <div className="flex items-center justify-between">
                        <span className="text-base font-extrabold tracking-tight">Pay<span className="text-accent">Flow</span></span>
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/70">Wallet</span>
                    </div>
                    <div>
                        <div className="mb-3 h-7 w-10 rounded-md bg-gradient-to-br from-accent to-amber-300/90" />
                        <div className="text-base font-semibold tabular-nums tracking-[0.18em]">•••• •••• •••• {last4}</div>
                        <div className="mt-1 truncate text-xs uppercase tracking-widest text-white/70">{name}</div>
                    </div>
                </div>
            </section>
        </div>

        <section className="mt-5 grid grid-cols-1 divide-y divide-line rounded-[2rem] border border-line bg-white/60 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <Stat label="Total added" value={`₹${rupees(totalAdded)}`} />
            <Stat label="Successful deposits" value={String(successCount)} />
            <Stat label="Pending deposits" value={String(pendingCount)} tone={pendingCount > 0 ? "text-amber-600" : undefined} />
        </section>

        <section className="mt-12">
            <SectionTitle eyebrow="Shortcuts" title="Quick" accent="actions" />
            <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
                <Action href="/transfer" label="Add Money" hint="From your bank" icon={<PlusIcon />} />
                <Action href="/p2p" label="Send to Mobile" hint="To any PayFlow user" icon={<SendIcon />} />
                <Action href="/transactions" label="History" hint="All your payments" icon={<ClockIcon />} />
                <Action href="/shop" label="Store" hint="Pay with your wallet" icon={<BagIcon />} />
            </div>
        </section>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12">
            <section className="lg:col-span-8">
                <div className="flex items-end justify-between">
                    <SectionTitle eyebrow="Latest" title="Recent" accent="activity" />
                    <Link href="/transactions" className="group inline-flex items-center gap-1.5 text-sm font-bold text-ink-900">
                        View all <span className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"><ArrowIcon /></span>
                    </Link>
                </div>
                <div className="mt-6 rounded-[2rem] bg-white px-6 shadow-card sm:px-8">
                    {activity.length === 0
                        ? <div className="py-14 text-center text-sm text-ink-500">No activity yet</div>
                        : <ul className="divide-y divide-line">
                            {activity.map((a, i) => <li key={i} className="flex items-center justify-between gap-4 py-5">
                                <div className="flex min-w-0 items-center gap-4">
                                    <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${a.sign === "+" ? "bg-brand-100 text-brand-800" : "bg-surface text-ink-900"}`}>
                                        {a.sign === "+" ? <ArrowInIcon /> : <ArrowOutIcon />}
                                    </span>
                                    <div className="min-w-0">
                                        <div className="truncate text-[15px] font-bold text-ink-900">{a.title}</div>
                                        <div className="mt-0.5 text-xs text-ink-500">{when(a.time)}</div>
                                    </div>
                                </div>
                                <div className="flex shrink-0 flex-col items-end gap-1">
                                    <div className={`text-base font-extrabold tabular-nums ${a.sign === "+" && a.status === "Success" ? "text-brand-700" : "text-ink-900"}`}>
                                        {a.sign}₹{rupees(a.amount)}
                                    </div>
                                    {pill[a.status] && <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${pill[a.status]}`}>
                                        {a.status}
                                    </span>}
                                </div>
                            </li>)}
                        </ul>}
                </div>
            </section>

            <section className="relative flex min-h-[320px] flex-col justify-between overflow-hidden rounded-[2rem] bg-accent p-8 lg:col-span-4 lg:mt-[4.75rem]">
                <div className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 rounded-full border border-ink-900/15" />
                <div className="pointer-events-none absolute -bottom-28 -right-28 h-80 w-80 rounded-full border border-ink-900/10" />
                <div className="relative">
                    <div className="text-xs font-bold uppercase tracking-[0.2em] text-ink-900/60">Offer</div>
                    <div className="mt-3 text-3xl font-extrabold leading-[1.1] tracking-tight text-ink-900">
                        Add ₹500, get a <span className="font-serif font-normal italic">reward</span>
                    </div>
                    <div className="mt-3 text-sm text-ink-900/70">Instant cashback credited to your wallet balance.</div>
                </div>
                <Link href="/transfer" className="group relative mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-ink-900 py-2 pl-5 pr-2 text-sm font-bold text-white transition hover:bg-ink-700">
                    Add money
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-ink-900 transition group-hover:rotate-45"><ArrowIcon /></span>
                </Link>
            </section>
        </div>
    </div>
}

function SectionTitle({ eyebrow, title, accent }: { eyebrow: string; title: string; accent: string }) {
    return <div>
        <div className="text-xs font-bold uppercase tracking-[0.2em] text-ink-500">{eyebrow}</div>
        <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-ink-900">
            {title} <span className="font-serif font-normal italic">{accent}</span>
        </h2>
    </div>
}

function Stat({ label, value, tone }: { label: string; value: string; tone?: string }) {
    return <div className="px-7 py-6">
        <div className="text-xs font-bold uppercase tracking-[0.18em] text-ink-500">{label}</div>
        <div className={`mt-2 text-3xl font-extrabold tabular-nums tracking-tight ${tone || "text-ink-900"}`}>{value}</div>
    </div>
}

function Action({ href, label, hint, icon }: { href: string; label: string; hint: string; icon: ReactNode }) {
    return <Link href={href} className="group flex min-h-[150px] flex-col justify-between rounded-3xl bg-white p-5 shadow-card transition duration-300 hover:-translate-y-1 hover:bg-ink-900">
        <div className="flex items-start justify-between">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-surface text-ink-900 transition group-hover:bg-accent">
                {icon}
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink-900 transition group-hover:rotate-45 group-hover:border-white/25 group-hover:text-white">
                <ArrowIcon />
            </span>
        </div>
        <div>
            <div className="text-base font-extrabold tracking-tight text-ink-900 transition group-hover:text-white">{label}</div>
            <div className="mt-0.5 text-xs text-ink-500 transition group-hover:text-white/60">{hint}</div>
        </div>
    </Link>
}

function Grid() {
    return <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full text-white/[0.06]">
        <defs>
            <pattern id="dash-grid" width="44" height="44" patternUnits="userSpaceOnUse">
                <path d="M44 0H0V44" fill="none" stroke="currentColor" />
            </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dash-grid)" />
    </svg>
}

const icon = "h-5 w-5";
function ArrowIcon() {
    return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.2" stroke="currentColor" className="h-4 w-4"><path strokeLinecap="round" strokeLinejoin="round" d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" /></svg>
}
function PlusIcon() {
    return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className={icon}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
}
function SendIcon() {
    return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.8" stroke="currentColor" className={icon}><path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" /></svg>
}
function ClockIcon() {
    return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.8" stroke="currentColor" className={icon}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></svg>
}
function BagIcon() {
    return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.8" stroke="currentColor" className={icon}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007Z" /></svg>
}
function ArrowInIcon() {
    return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className={icon}><path strokeLinecap="round" strokeLinejoin="round" d="m19.5 4.5-15 15m0 0h11.25m-11.25 0V8.25" /></svg>
}
function ArrowOutIcon() {
    return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className={icon}><path strokeLinecap="round" strokeLinejoin="round" d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" /></svg>
}
