import { requireAdmin } from "@/lib/session";
import { Sidebar } from "@/components/admin/sidebar";

export const dynamic = "force-dynamic";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireAdmin();

  return (
    <div className="flex min-h-screen bg-navy text-slate-100 dark">
      <Sidebar user={{ name: user.name, role: user.role }} />
      <div className="flex-1 overflow-x-hidden">{children}</div>
    </div>
  );
}
