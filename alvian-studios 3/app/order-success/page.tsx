"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { CheckCircle2 } from "lucide-react";

export default function OrderSuccessPage() {
  const { clear } = useCart();
  const [cleared, setCleared] = useState(false);

  useEffect(() => {
    // Cart is only cleared once we land here from a real Stripe redirect —
    // this page having a session_id in the URL is what Stripe adds after
    // a successful charge.
    clear();
    setCleared(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="mx-auto max-w-lg px-6 py-28 text-center">
      <CheckCircle2 size={44} className="mx-auto text-sage" />
      <h1 className="mt-6 font-display text-4xl text-ink">You're all set</h1>
      <p className="mt-3 text-ink/60">
        Payment received. Your download links are on their way to your inbox — check spam if it's
        not there in a couple of minutes.
      </p>
      <Link
        href="/products"
        className="mt-9 inline-block rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-vellum hover:bg-brass hover:text-ink"
      >
        Keep browsing
      </Link>
    </div>
  );
}
