"use server";

import crypto from "crypto";
import prisma from "@repo/db/client";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth";
import { PRODUCTS } from "../products";

const STORE_NUMBER = "0000000000";

export async function shopPurchase(productId: string) {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
        return { ok: false, message: "Please log in to purchase" };
    }

    // The price is read from the catalog on the server, never from the request
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) {
        return { ok: false, message: "Product not found" };
    }

    const userId = Number(session.user.id);
    const amountInPaise = Math.round(product.price * 100);

    try {
        await prisma.$transaction(async (tx) => {
            // The store has its own account. Its password is random and is never a bcrypt hash, so nobody can log in to it.
            const store = await tx.user.upsert({
                where: { number: STORE_NUMBER },
                update: {},
                create: {
                    number: STORE_NUMBER,
                    name: "PayFlow Store",
                    password: crypto.randomBytes(32).toString("hex"),
                    Balance: { create: { amount: 0, locked: 0 } }
                }
            });

            const [firstId, secondId] = userId < store.id ? [userId, store.id] : [store.id, userId];
            await tx.$queryRaw`SELECT * FROM "Balance" WHERE "userId" IN (${firstId}, ${secondId}) ORDER BY "userId" ASC FOR UPDATE`;

            const balance = await tx.balance.findUnique({
                where: { userId }
            });

            if (!balance || balance.amount < amountInPaise) {
                throw new Error("Insufficient wallet balance");
            }

            await tx.balance.update({
                where: { userId },
                data: { amount: { decrement: amountInPaise } }
            });

            await tx.balance.upsert({
                where: { userId: store.id },
                update: { amount: { increment: amountInPaise } },
                create: { userId: store.id, amount: amountInPaise, locked: 0 }
            });

            await tx.p2pTransfer.create({
                data: {
                    fromUserId: userId,
                    toUserId: store.id,
                    amount: amountInPaise,
                    timestamp: new Date()
                }
            });
        });

        return { ok: true, message: `Successfully purchased ${product.name} for ₹${product.price}!` };
    } catch (e) {
        if (e instanceof Error && e.message === "Insufficient wallet balance") {
            return { ok: false, message: "Insufficient wallet balance. Please add money first." };
        }
        console.error("Shop purchase error:", e);
        return { ok: false, message: "Failed to complete purchase. Please try again." };
    }
}
