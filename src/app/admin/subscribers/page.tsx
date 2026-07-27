import { desc } from "drizzle-orm";
import { Download, Mail } from "lucide-react";
import { PageHeader, Card, EmptyState, Button } from "@/components/admin/ui";
import { db } from "@/db";
import { newsletterSubscribers } from "@/db/schema";

export const dynamic = "force-dynamic";

async function getSubscribers() {
  try {
    return await db
      .select()
      .from(newsletterSubscribers)
      .orderBy(desc(newsletterSubscribers.createdAt));
  } catch {
    return [];
  }
}

export default async function SubscribersPage() {
  const subs = await getSubscribers();

  return (
    <div className="p-8">
      <PageHeader
        title="Newsletter Subscribers"
        description={`${subs.length} ${subs.length === 1 ? "subscriber" : "subscribers"}`}
        action={
          subs.length > 0 ? (
            <Button href="/admin/subscribers/export">
              <Download className="h-4 w-4" />
              Export CSV
            </Button>
          ) : null
        }
      />

      {subs.length === 0 ? (
        <EmptyState
          title="No subscribers yet"
          hint="Signups from the website newsletter form will appear here."
        />
      ) : (
        <Card className="overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 text-left text-xs uppercase tracking-wider text-slate-500">
                <th className="px-6 py-4 font-semibold">Email</th>
                <th className="px-6 py-4 font-semibold">Source</th>
                <th className="px-6 py-4 font-semibold">Subscribed</th>
              </tr>
            </thead>
            <tbody>
              {subs.map((s) => (
                <tr
                  key={s.id}
                  className="border-b border-white/5 last:border-0 hover:bg-white/[0.02]"
                >
                  <td className="px-6 py-4">
                    <span className="flex items-center gap-2 text-slate-200">
                      <Mail className="h-4 w-4 text-deepblue-400" />
                      {s.email}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-400">{s.source}</td>
                  <td className="px-6 py-4 text-slate-400">
                    {s.createdAt.toLocaleDateString(undefined, {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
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
