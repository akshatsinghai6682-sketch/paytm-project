import prisma from "@repo/db/client";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "../../lib/auth";
import { DashboardView, type Activity } from "../../../components/DashboardView";

async function getData() {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
        redirect("/signin");
    }
    const userId = Number(session.user.id);

    const [user, balance, onRamp, sent, received] = await Promise.all([
        prisma.user.findUnique({ where: { id: userId } }),
        prisma.balance.findFirst({ where: { userId } }),
        prisma.onRampTransaction.findMany({ where: { userId }, orderBy: { startTime: "desc" } }),
        prisma.p2pTransfer.findMany({ where: { fromUserId: userId }, orderBy: { timestamp: "desc" }, take: 5 }),
        prisma.p2pTransfer.findMany({ where: { toUserId: userId }, orderBy: { timestamp: "desc" }, take: 5 })
    ]);

    // look up the other person's name/number for each transfer
    const otherIds = Array.from(new Set([
        ...sent.map(t => t.toUserId),
        ...received.map(t => t.fromUserId)
    ]));
    const others = await prisma.user.findMany({ where: { id: { in: otherIds } } });
    const label = (id: number) => {
        const u = others.find(o => o.id === id);
        return u?.name || u?.number || "user";
    };

    const activity: Activity[] = [
        ...onRamp.map(t => ({
            title: `Added from ${t.provider}`,
            time: t.startTime,
            amount: t.amount,
            sign: "+" as const,
            status: t.status
        })),
        ...sent.map(t => ({
            title: `Sent to ${label(t.toUserId)}`,
            time: t.timestamp,
            amount: t.amount,
            sign: "-" as const,
            status: "Success"
        })),
        ...received.map(t => ({
            title: `Received from ${label(t.fromUserId)}`,
            time: t.timestamp,
            amount: t.amount,
            sign: "+" as const,
            status: "Success"
        }))
    ]
        .sort((a, b) => b.time.getTime() - a.time.getTime())
        .slice(0, 6);

    const success = onRamp.filter(t => t.status === "Success");

    return {
        name: session?.user?.name || "there",
        phone: user?.number || "",
        amount: balance?.amount ?? 0,
        totalAdded: success.reduce((s, t) => s + t.amount, 0),
        successCount: success.length,
        pendingCount: onRamp.filter(t => t.status === "Processing").length,
        activity
    };
}

function greeting() {
    const h = Number(new Intl.DateTimeFormat("en-IN", { hour: "numeric", hourCycle: "h23", timeZone: "Asia/Kolkata" }).format(new Date()));
    if (h < 12) return "Good morning";
    if (h < 17) return "Good afternoon";
    return "Good evening";
}

export default async function () {
    const data = await getData();

    return <DashboardView greeting={greeting()} {...data} />
}
