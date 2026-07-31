import ProductForm from "@/components/admin/ProductForm";

export default function NewProductPage() {
  return (
    <div>
      <h1 className="font-display text-3xl text-ink">Add a product</h1>
      <p className="mt-1 text-sm text-ink/60">This goes live on the site as soon as you publish.</p>
      <div className="mt-8">
        <ProductForm mode="new" />
      </div>
    </div>
  );
}
