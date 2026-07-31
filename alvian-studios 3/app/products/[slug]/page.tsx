import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Star, Download, ShieldCheck, Infinity as InfinityIcon } from "lucide-react";
import { getProductBySlug, getAllProducts } from "@/lib/products";
import { siteConfig } from "@/lib/site";
import ProductCard from "@/components/ProductCard";
import AddToCartButton from "@/components/AddToCartButton";

export const dynamic = "force-dynamic";

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const product = getProductBySlug(params.slug);
  if (!product) return {};
  return {
    title: product.title,
    description: product.tagline,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: { title: product.title, description: product.tagline, type: "website" },
  };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);
  if (!product) return notFound();

  const related = getAllProducts().filter((p) => p.slug !== product.slug).slice(0, 3);
  const siteUrl = siteConfig.url;

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description,
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: product.price,
      availability: "https://schema.org/InStock",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Shop", item: `${siteUrl}/products` },
      { "@type": "ListItem", position: 3, name: product.title, item: `${siteUrl}/products/${product.slug}` },
    ],
  };

  const previewEmojis = ["🌿", "☀️", "🐈", "✦"];

  return (
    <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <nav aria-label="Breadcrumb" className="mb-8 text-sm text-ink/50">
        <ol className="flex items-center gap-2">
          <li><Link href="/" className="hover:text-ink">Home</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href="/products" className="hover:text-ink">Shop</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-ink">{product.title}</li>
        </ol>
      </nav>

      <div className="grid grid-cols-1 gap-14 lg:grid-cols-2">
        {/* Gallery */}
        <div>
          <div
            role="img"
            aria-label={`Main preview of ${product.title}`}
            className="perf-edge flex aspect-square items-center justify-center rounded-xl2 border border-line bg-gradient-to-br from-brass/15 to-clay/10 text-7xl"
          >
            <span aria-hidden="true">🏷️</span>
          </div>
          <div className="mt-4 grid grid-cols-4 gap-3">
            {previewEmojis.map((emoji, i) => (
              <div
                key={i}
                role="img"
                aria-label={`${product.title} detail preview ${i + 1}`}
                className="flex aspect-square items-center justify-center rounded-lg border border-line bg-white/50 text-xl transition-transform hover:scale-105"
              >
                <span aria-hidden="true">{emoji}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          {product.bestSeller && (
            <span className="rounded-full bg-ink px-3 py-1 font-mono text-[10px] uppercase tracking-wide text-vellum">
              Best seller
            </span>
          )}
          <h1 className="mt-4 font-display text-4xl text-ink">{product.title}</h1>
          <p className="mt-2 text-ink/60">{product.tagline}</p>

          <div className="mt-4 flex items-center gap-2 text-sm text-ink/60">
            <Star size={15} aria-hidden="true" className="fill-brass text-brass" />
            <span className="font-medium text-ink">{product.rating}</span>
            <span>({product.reviewCount} reviews)</span>
          </div>

          <div className="mt-6 flex items-baseline gap-3">
            <span className="font-mono text-3xl text-ink">${product.price}</span>
            {product.compareAt && (
              <span className="font-mono text-lg text-ink/40 line-through">${product.compareAt}</span>
            )}
            {product.compareAt && (
              <span className="rounded-full bg-clay/10 px-2.5 py-1 text-xs font-medium text-clay">
                Save {Math.round((1 - product.price / product.compareAt) * 100)}%
              </span>
            )}
          </div>

          <AddToCartButton product={product} />
          <p className="mt-3 text-center text-xs text-ink/50">
            {product.sheetCount} sheets · {product.stickerCount} stickers · {product.formats.join(", ")}
          </p>

          <div className="cut-line my-8" />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="flex items-center gap-2 text-sm text-ink/70">
              <Download size={16} aria-hidden="true" className="text-brass" /> Instant download
            </div>
            <div className="flex items-center gap-2 text-sm text-ink/70">
              <ShieldCheck size={16} aria-hidden="true" className="text-brass" /> Commercial license
            </div>
            <div className="flex items-center gap-2 text-sm text-ink/70">
              <InfinityIcon size={16} aria-hidden="true" className="text-brass" /> Lifetime access
            </div>
          </div>

          <div className="cut-line my-8" />

          <div>
            <h2 className="font-display text-lg text-ink">Description</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink/70">{product.description}</p>
          </div>

          <div className="mt-6">
            <h2 className="font-display text-lg text-ink">What's included</h2>
            <ul className="mt-2 space-y-1.5 text-sm text-ink/70">
              {product.whatsIncluded.map((item) => (
                <li key={item} className="flex gap-2">
                  <span aria-hidden="true" className="text-brass">—</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6">
            <h2 className="font-display text-lg text-ink">License</h2>
            <p className="mt-2 text-sm text-ink/70">
              {product.license}. Use these in Etsy listings, print-on-demand products, and client
              work. Reselling the raw files as-is isn't covered — see the full{" "}
              <Link href="/license" className="underline decoration-line underline-offset-4 hover:text-ink">
                license page
              </Link>{" "}
              for details.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-20">
        <h2 className="font-display text-2xl text-ink">Frequently bought together</h2>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
