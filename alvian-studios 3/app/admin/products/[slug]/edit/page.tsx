import { notFound } from "next/navigation";
import { getProductBySlug } from "@/lib/products";
import ProductForm from "@/components/admin/ProductForm";

export const dynamic = "force-dynamic";

export default function EditProductPage({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);
  if (!product) return notFound();

  return (
    <div>
      <h1 className="font-display text-3xl text-ink">Edit product</h1>
      <p className="mt-1 text-sm text-ink/60">Changes go live on the site as soon as you save.</p>
      <div className="mt-8">
        <ProductForm mode="edit" initial={product} />
      </div>
    </div>
  );
}
