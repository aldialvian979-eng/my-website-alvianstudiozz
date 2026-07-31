import Link from "next/link";
import { getAllProducts } from "@/lib/products";

export const dynamic = "force-dynamic";

export default function AdminProductsPage() {
  const products = getAllProducts();

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl text-ink">Products</h1>
          <p className="mt-1 text-sm text-ink/60">{products.length} products live on the site.</p>
        </div>
        <Link
          href="/admin/products/new"
          className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-vellum hover:bg-brass hover:text-ink"
        >
          + Add product
        </Link>
      </div>

      <div className="mt-8 divide-y divide-line rounded-xl2 border border-line bg-white/50">
        {products.map((p) => (
          <div key={p.slug} className="flex items-center justify-between gap-4 p-5">
            <div>
              <p className="font-display text-ink">{p.title}</p>
              <p className="text-sm text-ink/50">{p.tagline}</p>
              <p className="mt-1 font-mono text-xs text-ink/40">
                /{p.slug} · ${p.price} · {p.bestSeller ? "Best seller" : p.newArrival ? "New arrival" : "Standard"}
              </p>
            </div>
            <Link
              href={`/admin/products/${p.slug}/edit`}
              className="shrink-0 rounded-full border border-line px-4 py-2 text-sm text-ink hover:border-ink"
            >
              Edit
            </Link>
          </div>
        ))}
        {products.length === 0 && (
          <p className="p-8 text-center text-sm text-ink/50">
            No products yet. Click "Add product" to create your first one.
          </p>
        )}
      </div>
    </div>
  );
}
