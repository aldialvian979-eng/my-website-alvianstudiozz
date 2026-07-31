"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { Minus, Plus, X } from "lucide-react";

export default function CheckoutPage() {
  const { items, updateQty, removeItem, subtotal } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleCheckout() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) {
        throw new Error(data.error || "Couldn't start checkout. Please try again.");
      }
      window.location.href = data.url;
    } catch (err: any) {
      setError(err.message ?? "Something went wrong.");
      setLoading(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-6 py-24 text-center">
        <h1 className="font-display text-3xl text-ink">Your cart is empty</h1>
        <p className="mt-3 text-ink/60">Nothing here yet — go find something worth downloading.</p>
        <Link
          href="/products"
          className="mt-7 inline-block rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-vellum hover:bg-brass hover:text-ink"
        >
          Browse the shop
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-16 lg:px-10">
      <h1 className="font-display text-4xl text-ink">Checkout</h1>
      <p className="mt-2 text-ink/60">Instant download after payment — nothing ships, nothing waits.</p>

      <div className="mt-10 divide-y divide-line rounded-xl2 border border-line bg-white/50">
        {items.map((item) => (
          <div key={item.slug} className="flex items-center justify-between gap-4 p-5">
            <div>
              <p className="font-display text-ink">{item.title}</p>
              <p className="font-mono text-sm text-ink/50">${item.price} each</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 rounded-full border border-line px-2 py-1">
                <button
                  aria-label="Decrease quantity"
                  onClick={() => updateQty(item.slug, item.qty - 1)}
                  className="rounded-full p-1 hover:bg-vellum"
                >
                  <Minus size={13} />
                </button>
                <span className="w-4 text-center font-mono text-sm">{item.qty}</span>
                <button
                  aria-label="Increase quantity"
                  onClick={() => updateQty(item.slug, item.qty + 1)}
                  className="rounded-full p-1 hover:bg-vellum"
                >
                  <Plus size={13} />
                </button>
              </div>
              <span className="w-14 text-right font-mono text-sm text-ink">
                ${(item.price * item.qty).toFixed(2)}
              </span>
              <button
                aria-label={`Remove ${item.title}`}
                onClick={() => removeItem(item.slug)}
                className="text-ink/30 hover:text-clay"
              >
                <X size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-line pt-6">
        <span className="text-ink/60">Subtotal</span>
        <span className="font-mono text-xl text-ink">${subtotal.toFixed(2)}</span>
      </div>

      {error && (
        <p role="alert" className="mt-4 rounded-lg bg-clay/10 px-4 py-3 text-sm text-clay">{error}</p>
      )}

      <button
        onClick={handleCheckout}
        disabled={loading}
        className="mt-6 w-full rounded-full bg-ink py-4 text-sm font-medium text-vellum transition hover:bg-brass hover:text-ink disabled:opacity-50"
      >
        {loading ? "Redirecting to secure payment…" : "Pay with card, Apple Pay, or Google Pay"}
      </button>
      <p className="mt-3 text-center text-xs text-ink/50">
        Payment handled securely by Stripe. Alvian Studios never sees your card details.
      </p>
    </div>
  );
}
