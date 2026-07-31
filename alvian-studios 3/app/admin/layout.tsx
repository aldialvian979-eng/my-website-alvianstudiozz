import Link from "next/link";
import AdminLogoutButton from "@/components/admin/AdminLogoutButton";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-vellum">
      <div className="border-b border-line bg-white/50">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link href="/admin/products" className="font-display text-lg text-ink">
            Alvian Studios <span className="text-ink/40">/ admin</span>
          </Link>
          <div className="flex items-center gap-5 text-sm">
            <Link href="/products" target="_blank" className="text-ink/60 hover:text-ink">
              View live site ↗
            </Link>
            <AdminLogoutButton />
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-5xl px-6 py-10">{children}</div>
    </div>
  );
}
