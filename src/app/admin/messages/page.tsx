import { desc } from "drizzle-orm";
import { Mail } from "lucide-react";
import { PageHeader, Card, EmptyState } from "@/components/admin/ui";
import { db } from "@/db";
import { messages } from "@/db/schema";

export const dynamic = "force-dynamic";

async function getMessages() {
  try {
    return await db.select().from(messages).orderBy(desc(messages.createdAt));
  } catch {
    return [];
  }
}

export default async function MessagesPage() {
  const rows = await getMessages();

  return (
    <div className="p-8">
      <PageHeader
        title="Inbox"
        description={`${rows.length} contact ${rows.length === 1 ? "message" : "messages"}`}
      />

      {rows.length === 0 ? (
        <EmptyState
          title="No messages yet"
          hint="Submissions from the contact form will appear here."
        />
      ) : (
        <div className="space-y-3">
          {rows.map((m) => (
            <Card key={m.id} className="p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-deepblue-400" />
                  <span className="font-medium text-white">{m.name}</span>
                  <a
                    href={`mailto:${m.email}`}
                    className="text-sm text-deepblue-300 hover:underline"
                  >
                    {m.email}
                  </a>
                </div>
                <span className="text-xs text-slate-500">
                  {m.createdAt.toLocaleString()}
                </span>
              </div>
              {m.subject && (
                <p className="mt-3 text-sm font-semibold text-slate-200">
                  {m.subject}
                </p>
              )}
              <p className="mt-1 whitespace-pre-wrap text-sm text-slate-400">
                {m.body}
              </p>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
