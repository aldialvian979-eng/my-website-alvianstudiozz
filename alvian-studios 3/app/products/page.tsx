import type { Metadata } from "next";
import { getAllProducts } from "@/lib/products";
import ProductGrid from "@/components/ProductGrid";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Shop All Sticker Bundles",
  description: "Browse every sticker bundle at Alvian Studios. Instant download, commercial license included.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  const products = getAllProducts();

  return (
    <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-clay">Full catalog</p>
      <h1 className="mt-3 font-display text-4xl text-ink">Sticker Bundles</h1>
      <p className="mt-3 max-w-lg text-ink/60">
        {products.length} bundles, all with instant download and full commercial license.
      </p>

      <ProductGrid products={products} />
    </div>
  );
}
