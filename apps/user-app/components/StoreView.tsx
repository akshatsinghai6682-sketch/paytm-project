"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { shopPurchase } from "../app/lib/actions/shopPurchase";
import { PRODUCTS, type Product } from "../app/lib/products";

const CATEGORIES = [
  { key: "all", label: "All Items" },
  { key: "electronics", label: "Electronics" },
  { key: "vouchers", label: "Gift Cards" },
  { key: "fashion", label: "Fashion" },
  { key: "essentials", label: "Fitness & Life" },
] as const;

export function StoreView({ initialBalance }: { initialBalance: number }) {
  const [balance, setBalance] = useState<number>(initialBalance);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [purchasedProducts, setPurchasedProducts] = useState<string[]>([]);

  const filteredProducts = PRODUCTS.filter(
    (p) => activeCategory === "all" || p.category === activeCategory
  );

  const rupees = (paise: number) => (paise / 100).toLocaleString("en-IN");

  const handleCheckout = async (product: Product) => {
    setIsProcessing(true);
    try {
      const res = await shopPurchase(product.id);
      if (!res.ok) {
        toast.error(res.message);
        return;
      }

      // Update live local balance state
      setBalance((prev) => Math.max(0, prev - product.price * 100));
      setPurchasedProducts((prev) => [...prev, product.id]);
      toast.success(res.message);
      setSelectedProduct(null);
    } catch (e) {
      toast.error("Something went wrong with the purchase.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="w-full">
      <section className="relative mt-10 overflow-hidden rounded-[2rem] bg-ink-900 p-7 text-white sm:p-10">
        <div className="pointer-events-none absolute -left-20 -top-28 h-80 w-80 rounded-full bg-brand-500/30 blur-3xl" />
        <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-xl">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-white/60">
              PayFlow Store
            </div>
            <h1 className="mt-3 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">
              Shop and pay with your <span className="font-serif font-normal italic text-accent">wallet</span>
            </h1>
            <p className="mt-4 text-sm text-white/70 sm:text-base">
              Browse top gadgets, brand gift cards, and fashion. Enjoy instant 1-click checkout powered by your secure PayFlow digital balance.
            </p>
          </div>

          <div className="shrink-0 rounded-3xl bg-white/10 p-5 backdrop-blur">
            <div className="text-xs font-bold uppercase tracking-[0.18em] text-white/60">
              Your Wallet Balance
            </div>
            <div className="mt-1 text-3xl font-extrabold tabular-nums tracking-tight">
              <span className="text-accent">₹</span>{rupees(balance)}
            </div>
            <Link
              href="/transfer"
              className="mt-4 inline-flex items-center rounded-full bg-accent px-4 py-2 text-xs font-bold text-ink-900 transition hover:bg-white"
            >
              + Add Funds
            </Link>
          </div>
        </div>
      </section>

      <div className="mt-8 flex gap-2 overflow-x-auto pb-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.key}
            onClick={() => setActiveCategory(cat.key)}
            className={`whitespace-nowrap rounded-full border px-5 py-2.5 text-sm font-bold transition ${
              activeCategory === cat.key
                ? "border-ink-900 bg-ink-900 text-white"
                : "border-line bg-white text-ink-500 hover:border-ink-900 hover:text-ink-900"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredProducts.map((p) => {
          const isPurchased = purchasedProducts.includes(p.id);

          return (
            <div
              key={p.id}
              className="group flex flex-col justify-between rounded-3xl bg-white p-4 shadow-card transition duration-300 hover:-translate-y-1"
            >
              <div>
                <div className={`relative flex h-36 items-center justify-center rounded-2xl bg-gradient-to-br ${p.iconBg} text-6xl`}>
                  {p.icon}
                  <span className="absolute left-3 top-3 rounded-full bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-ink-900">
                    {p.tag}
                  </span>
                </div>

                <h3 className="mt-4 line-clamp-1 text-base font-extrabold tracking-tight text-ink-900">
                  {p.name}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink-500">
                  {p.description}
                </p>

                <div className="mt-3 flex items-center gap-1.5 text-xs text-ink-500">
                  <span className="font-bold text-ink-900">★ {p.rating}</span>
                  <span className="text-line">•</span>
                  <span>({p.reviews.toLocaleString()} reviews)</span>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between border-t border-line pt-4">
                <div>
                  <div className="text-xs text-ink-500 line-through">
                    ₹{p.originalPrice}
                  </div>
                  <div className="text-2xl font-extrabold tabular-nums tracking-tight text-ink-900">
                    ₹{p.price}
                  </div>
                </div>

                {isPurchased ? (
                  <span className="flex items-center gap-1 rounded-full bg-brand-100 px-4 py-2.5 text-xs font-bold text-brand-800">
                    ✓ Purchased
                  </span>
                ) : (
                  <button
                    onClick={() => setSelectedProduct(p)}
                    className="rounded-full bg-ink-900 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-accent hover:text-ink-900"
                  >
                    Buy Now
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/60 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-md rounded-[2rem] bg-white p-6 shadow-2xl sm:p-8">
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink-500 transition hover:bg-ink-900 hover:text-white"
            >
              ✕
            </button>

            <div className="flex items-center gap-4">
              <div
                className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${selectedProduct.iconBg} text-3xl`}
              >
                {selectedProduct.icon}
              </div>
              <div className="pr-10">
                <h3 className="text-lg font-extrabold tracking-tight text-ink-900">
                  {selectedProduct.name}
                </h3>
                <span className="text-xs capitalize text-ink-500">
                  {selectedProduct.category}
                </span>
              </div>
            </div>

            <div className="mt-6 space-y-2.5 rounded-2xl bg-surface p-5 text-sm">
              <div className="flex justify-between text-ink-500">
                <span>Item Subtotal</span>
                <span className="tabular-nums">₹{selectedProduct.originalPrice}</span>
              </div>
              <div className="flex justify-between font-semibold text-brand-700">
                <span>PayFlow Wallet Discount</span>
                <span className="tabular-nums">-₹{selectedProduct.originalPrice - selectedProduct.price}</span>
              </div>
              <div className="flex justify-between border-t border-line pt-3 text-base font-extrabold text-ink-900">
                <span>Total Amount</span>
                <span className="tabular-nums">₹{selectedProduct.price}</span>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between rounded-2xl border border-line p-4">
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.18em] text-ink-500">
                  Payment Method
                </div>
                <div className="mt-0.5 text-sm font-bold text-ink-900">
                  PayFlow Wallet
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs text-ink-500">Available</div>
                <div className="text-sm font-extrabold tabular-nums text-ink-900">
                  ₹{rupees(balance)}
                </div>
              </div>
            </div>

            {balance < selectedProduct.price * 100 ? (
              <div className="mt-4 flex items-center justify-between rounded-2xl bg-amber-100 p-4 text-xs text-amber-900">
                <span>Low balance for this order.</span>
                <Link
                  href="/transfer"
                  className="font-bold underline"
                >
                  + Add ₹{Math.ceil(selectedProduct.price - balance / 100)}
                </Link>
              </div>
            ) : null}

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                className="flex-1 rounded-full border border-ink-900/15 px-4 py-3 text-sm font-bold text-ink-900 transition hover:bg-surface"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={
                  isProcessing || balance < selectedProduct.price * 100
                }
                onClick={() => handleCheckout(selectedProduct)}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-ink-900 px-4 py-3 text-sm font-bold text-white transition hover:bg-ink-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isProcessing ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    <span>Processing…</span>
                  </>
                ) : (
                  <span>Pay ₹{selectedProduct.price}</span>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
