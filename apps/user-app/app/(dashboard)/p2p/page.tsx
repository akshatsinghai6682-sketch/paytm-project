import prisma from "@repo/db/client";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "../../lib/auth";
import { SendCard } from "../../../components/SendCard";
import { BalanceCard } from "../../../components/BalanceCard";
import { Card } from "@repo/ui/card";
import { PageHeader } from "../../../components/PageHeader";

async function getP2PData() {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
        redirect("/signin");
    }
    const userId = Number(session.user.id);

    const [balance, sent, received] = await Promise.all([
        prisma.balance.findFirst({ where: { userId } }),
        prisma.p2pTransfer.findMany({
            where: { fromUserId: userId },
            orderBy: { timestamp: "desc" },
            take: 6,
            include: { toUser: true }
        }),
        prisma.p2pTransfer.findMany({
            where: { toUserId: userId },
            orderBy: { timestamp: "desc" },
            take: 6,
            include: { fromUser: true }
        })
    ]);

    const combined = [
        ...sent.map(t => ({
            id: t.id,
            name: t.toUser.name || t.toUser.number,
            number: t.toUser.number,
            amount: t.amount,
            time: t.timestamp,
            type: "sent" as const
        })),
        ...received.map(t => ({
            id: t.id,
            name: t.fromUser.name || t.fromUser.number,
            number: t.fromUser.number,
            amount: t.amount,
            time: t.timestamp,
            type: "received" as const
        }))
    ].sort((a, b) => b.time.getTime() - a.time.getTime()).slice(0, 6);

    return {
        balance: {
            amount: balance?.amount || 0,
            locked: balance?.locked || 0
        },
        transfers: combined
    };
}

export default async function () {
    const { balance, transfers } = await getP2PData();

    return (
        <div className="w-full">
            <PageHeader eyebrow="To any PayFlow user" title="Send" accent="money" />
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                <div>
                    <SendCard />
                </div>
                <div className="space-y-5">
                    <BalanceCard amount={balance.amount} locked={balance.locked} />
                    <Card title="Recent Transfers">
                        {transfers.length === 0 ? (
                            <div className="py-10 text-center text-sm text-ink-500">
                                No transfers yet
                            </div>
                        ) : (
                            <div className="divide-y divide-line">
                                {transfers.map(t => (
                                    <div key={t.id} className="flex items-center justify-between gap-4 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-extrabold ${
                                                t.type === "sent" ? "bg-surface text-ink-900" : "bg-brand-100 text-brand-800"
                                            }`}>
                                                {t.type === "sent" ? "↑" : "↓"}
                                            </div>
                                            <div>
                                                <div className="text-sm font-bold text-ink-900">
                                                    {t.type === "sent" ? `Sent to ${t.name}` : `Received from ${t.name}`}
                                                </div>
                                                <div className="mt-0.5 text-xs text-ink-500">
                                                    {t.time.toDateString()}
                                                </div>
                                            </div>
                                        </div>
                                        <div className={`font-extrabold tabular-nums ${
                                            t.type === "sent" ? "text-ink-900" : "text-brand-700"
                                        }`}>
                                            {t.type === "sent" ? "-" : "+"}₹{(t.amount / 100).toLocaleString("en-IN")}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </Card>
                </div>
            </div>
        </div>
    );
}