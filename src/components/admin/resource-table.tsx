import Link from "next/link";
import { Card, EmptyState } from "@/components/admin/ui";
import { DeleteButton } from "@/components/admin/delete-button";

export interface ResourceRow {
  id: string;
  cells: React.ReactNode[];
  editHref: string;
  deleteAction: () => Promise<void>;
  deleteLabel?: string;
}

export function ResourceTable({
  columns,
  rows,
  emptyTitle,
  emptyHint,
}: {
  columns: string[];
  rows: ResourceRow[];
  emptyTitle: string;
  emptyHint?: string;
}) {
  if (rows.length === 0) {
    return <EmptyState title={emptyTitle} hint={emptyHint} />;
  }

  return (
    <Card className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-white/10 text-left text-xs uppercase tracking-wider text-slate-500">
            {columns.map((c) => (
              <th key={c} className="px-6 py-4 font-semibold">
                {c}
              </th>
            ))}
            <th className="px-6 py-4" />
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.id}
              className="border-b border-white/5 last:border-0 hover:bg-white/[0.02]"
            >
              {row.cells.map((cell, i) => (
                <td key={i} className="px-6 py-4 text-slate-300">
                  {i === 0 ? (
                    <Link
                      href={row.editHref}
                      className="font-medium text-slate-100 hover:text-deepblue-300"
                    >
                      {cell}
                    </Link>
                  ) : (
                    cell
                  )}
                </td>
              ))}
              <td className="px-6 py-4 text-right">
                <div className="flex items-center justify-end gap-1">
                  <Link
                    href={row.editHref}
                    className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-400 transition-colors hover:bg-white/5 hover:text-white"
                  >
                    Edit
                  </Link>
                  <DeleteButton action={row.deleteAction} label={row.deleteLabel} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}
