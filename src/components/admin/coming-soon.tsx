import { Construction } from "lucide-react";
import { PageHeader } from "@/components/admin/ui";

/**
 * Placeholder for admin CRUD sections scaffolded but not yet implemented.
 * The News module (`/admin/news`) is the reference pattern to replicate.
 */
export function ComingSoon({
  title,
  entity,
}: {
  title: string;
  entity: string;
}) {
  return (
    <div className="p-8">
      <PageHeader title={title} />
      <div className="rounded-2xl border border-dashed border-white/15 p-12 text-center">
        <Construction className="mx-auto h-8 w-8 text-deepblue-400" />
        <p className="mt-4 text-sm font-medium text-slate-200">
          {entity} management is scaffolded and next in line.
        </p>
        <p className="mx-auto mt-1 max-w-md text-xs text-slate-500">
          The database table and public pages exist; this CRUD screen follows the
          same pattern as the fully-built News module.
        </p>
      </div>
    </div>
  );
}
