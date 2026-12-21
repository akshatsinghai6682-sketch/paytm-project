import { describe, it, expect, vi, beforeEach } from "vitest";

// In-memory stand-in for the Prisma calls the actions use, so the tests need no database.
const { db, client, state } = vi.hoisted(() => {
const db: any = { users: [], balances: [], onramps: [], transfers: [] };
const state: any = { session: null };
const match = (row: any, where: any) => Object.entries(where).every(([k, v]) => row[k] === v);
const applyData = (row: any, data: any) => { for (const [k, v] of Object.entries<any>(data)) {
  if (v && typeof v === "object" && "increment" in v) row[k] += v.increment;
  else if (v && typeof v === "object" && "decrement" in v) row[k] -= v.decrement;
  else row[k] = v; } };
const client: any = {
  user: {
    findFirst: async ({ where }: any) => db.users.find((u: any) => match(u, where)) || null,
    create: async ({ data }: any) => { const { Balance, ...rest } = data; const u = { id: db.users.length + 1, name: null, ...rest }; db.users.push(u);
      if (Balance?.create) db.balances.push({ userId: u.id, ...Balance.create }); return u; },
    upsert: async ({ where, create }: any) => db.users.find((u: any) => match(u, where)) || client.user.create({ data: create }),
  },
  balance: {
    findUnique: async ({ where }: any) => db.balances.find((b: any) => match(b, where)) || null,
    update: async ({ where, data }: any) => { const b = db.balances.find((x: any) => match(x, where)); applyData(b, data); return b; },
    upsert: async ({ where, update, create }: any) => { const b = db.balances.find((x: any) => match(x, where)); if (b) { applyData(b, update); return b; } db.balances.push({ ...create }); return create; },
    create: async ({ data }: any) => { db.balances.push({ ...data }); return data; },
  },
  onRampTransaction: {
    findUnique: async ({ where }: any) => db.onramps.find((t: any) => match(t, where)) || null,
    create: async ({ data }: any) => { db.onramps.push({ ...data }); return data; },
    update: async ({ where, data }: any) => { const r = db.onramps.find((t: any) => match(t, where)); applyData(r, data); return r; },
    updateMany: async ({ where, data }: any) => { const rows = db.onramps.filter((t: any) => match(t, where)); rows.forEach((r: any) => applyData(r, data)); return { count: rows.length }; },
  },
  p2pTransfer: { create: async ({ data }: any) => { db.transfers.push({ ...data }); return data; } },
  $queryRaw: async () => [],
  $transaction: async (fn: any) => fn(client),
};
return { db, client, state };
});
vi.mock("@repo/db/client", () => ({ default: client }));
vi.mock("next-auth", () => ({ getServerSession: async () => state.session }));
vi.mock("next-auth/providers/credentials", () => ({ default: (cfg: any) => cfg }));
vi.mock("next-auth/jwt", () => ({ decode: async () => null, encode: async () => "" }));

import bcrypt from "bcryptjs";
vi.mock("bcrypt", async () => { const b = (await import("bcryptjs")).default; return { default: b }; });

import { payTransaction, failTransaction } from "../app/lib/actions/mockBank";
import { shopPurchase } from "../app/lib/actions/shopPurchase";
import { createOnRampTransaction } from "../app/lib/actions/createOnRamptxn";
import { authOptions } from "../app/lib/auth";
import { PRODUCTS } from "../app/lib/products";

const total = () => db.balances.reduce((s: number, b: any) => s + b.amount, 0);
const bal = (userId: number) => db.balances.find((b: any) => b.userId === userId).amount;
const authorize = (c: any) => (authOptions.providers[0] as any).authorize(c);

beforeEach(async () => {
  db.users = [{ id: 1, number: "1111111111", name: "alice", password: await bcrypt.hash("alice", 4) }, { id: 2, number: "2222222222", name: "bob", password: await bcrypt.hash("bob", 4) }];
  db.balances = [{ userId: 1, amount: 20000, locked: 0 }, { userId: 2, amount: 50000, locked: 0 }];
  db.onramps = [{ token: "t1", userId: 1, amount: 50000, status: "Processing", provider: "HDFC Bank" }];
  db.transfers = [];
  state.session = { user: { id: "1" } };
});

describe("payTransaction", () => {
  it("credits once, a second call does not credit again", async () => {
    expect((await payTransaction("t1")).ok).toBe(true);
    expect(bal(1)).toBe(70000);
    const again = await payTransaction("t1");
    expect(again.ok).toBe(false);
    expect(bal(1)).toBe(70000);
  });
  it("cannot capture a cancelled payment", async () => {
    expect((await failTransaction("t1")).ok).toBe(true);
    expect((await payTransaction("t1")).ok).toBe(false);
    expect(bal(1)).toBe(20000);
  });
  it("rejects another user's token", async () => {
    state.session = { user: { id: "2" } };
    expect((await payTransaction("t1")).ok).toBe(false);
    expect(bal(2)).toBe(50000);
  });
});

describe("shopPurchase", () => {
  it("charges the catalog price and credits the store account", async () => {
    const p = PRODUCTS.find(x => x.id === "p2")!;
    const before = total();
    const res = await shopPurchase("p2");
    expect(res.ok).toBe(true);
    expect(bal(1)).toBe(20000 - p.price * 100);
    const store = db.users.find((u: any) => u.number === "0000000000");
    expect(bal(store.id)).toBe(p.price * 100);
    expect(total()).toBe(before);
    expect(db.transfers).toHaveLength(1);
  });
  it("user id 2 can buy and no money disappears", async () => {
    state.session = { user: { id: "2" } };
    const before = total();
    expect((await shopPurchase("p4")).ok).toBe(true);
    expect(total()).toBe(before);
  });
  it("rejects an unknown product and a low balance", async () => {
    expect((await shopPurchase("nope")).ok).toBe(false);
    expect((await shopPurchase("p1")).ok).toBe(false);
    expect(bal(1)).toBe(20000);
  });
  it("store account cannot be logged in to", async () => {
    await shopPurchase("p2");
    expect(await authorize({ phone: "0000000000", password: "anything", mode: "signin" })).toBeNull();
  });
});

describe("authorize", () => {
  it("logs in an existing user and rejects a wrong password", async () => {
    expect((await authorize({ phone: "1111111111", password: "alice", mode: "signin" })).id).toBe("1");
    expect(await authorize({ phone: "1111111111", password: "wrong", mode: "signin" })).toBeNull();
  });
  it("does not create an account from the sign in tab", async () => {
    expect(await authorize({ phone: "9876543210", password: "secret12", mode: "signin" })).toBeNull();
    expect(db.users).toHaveLength(2);
  });
  it("creates an account on sign up only with a valid phone and password", async () => {
    expect(await authorize({ phone: "12345", password: "secret12", name: "Riya", mode: "signup" })).toBeNull();
    expect(await authorize({ phone: "0000000000", password: "secret12", name: "Riya", mode: "signup" })).toBeNull();
    expect(await authorize({ phone: "9876543210", password: "abc", name: "Riya", mode: "signup" })).toBeNull();
    expect(await authorize({ phone: "9876543210", password: "secret12", name: " ", mode: "signup" })).toBeNull();
    const u = await authorize({ phone: "9876543210", password: "secret12", name: "Riya", mode: "signup" });
    expect(u.name).toBe("Riya");
    expect(u.email).toBe("9876543210");
    expect(bal(Number(u.id))).toBe(0);
    expect((await authorize({ phone: "9876543210", password: "secret12", mode: "signin" })).id).toBe(u.id);
  });
});

describe("createOnRampTransaction", () => {
  it("accepts a supported bank and rejects others and bad amounts", async () => {
    expect((await createOnRampTransaction("HDFC Bank", 500)).message).toBe("Done");
    expect((await createOnRampTransaction("Fake Bank", 500)).message).toBe("Unsupported bank");
    expect((await createOnRampTransaction("HDFC Bank", Infinity)).message).toBe("Invalid amount");
    expect((await createOnRampTransaction("HDFC Bank", -5)).message).toBe("Invalid amount");
  });
});
