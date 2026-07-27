import Link from "next/link";
import { desc } from "drizzle-orm";
import { Plus, Star } from "lucide-react";
import { PageHeader, Card, EmptyState, Button } from "@/components/admin/ui";
import { DeleteButton } from "@/components/admin/delete-button";
import { db } from "@/db";
import { newsPosts } from "@/db/schema";
import { deleteNews } from "./actions";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

async function getNews() {
  try {
    return await db.select().from(newsPosts).orderBy(desc(newsPosts.createdAt));
  } catch {
    return [];
  }
}

const statusStyles: Record<string, string> = {
  published: "bg-emerald-500/15 text-emerald-300",
  draft: "bg-amber-500/15 text-amber-300",
  archived: "bg-slate-500/15 text-slate-400",
};

export default async function NewsListPage() {
  const posts = await getNews();

  return (
    <div className="p-8">
      <PageHeader
        title="News"
        description="Create, edit and publish newsroom articles."
        action={
          <Button href="/admin/news/new">
            <Plus className="h-4 w-4" />
            New article
          </Button>
        }
      />

      {posts.length === 0 ? (
        <EmptyState
          title="No articles yet"
          hint="Click “New article” to publish your first story."
        />
      ) : (
        <Card className="overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 text-left text-xs uppercase tracking-wider text-slate-500">
                <th className="px-6 py-4 font-semibold">Title</th>
                <th className="px-6 py-4 font-semibold">Category</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold">Updated</th>
                <th className="px-6 py-4" />
              </tr>
            </thead>
            <tbody>
              {posts.map((p) => (
                <tr
                  key={p.id}
                  className="border-b border-white/5 last:border-0 hover:bg-white/[0.02]"
                >
                  <td className="px-6 py-4">
                    <Link
                      href={`/admin/news/${p.id}`}
                      className="flex items-center gap-2 font-medium text-slate-100 hover:text-deepblue-300"
                    >
                      {p.featured && (
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      )}
                      {p.title}
                    </Link>
                  </td>
                  <td className="px-6 py-4 capitalize text-slate-400">
                    {p.category}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-1 text-xs font-medium capitalize",
                        statusStyles[p.status]
                      )}
                    >
                      {p.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-400">
                    {p.updatedAt.toLocaleDateString(undefined, {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Link
                        href={`/admin/news/${p.id}`}
                        className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-400 transition-colors hover:bg-white/5 hover:text-white"
                      >
                        Edit
                      </Link>
                      <DeleteButton
                        action={async () => {
                          "use server";
                          await deleteNews(p.id);
                        }}
                        label={`Delete “${p.title}”? This cannot be undone.`}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
    </div>
  );
}
