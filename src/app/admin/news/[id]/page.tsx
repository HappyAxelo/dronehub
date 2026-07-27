import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { PageHeader } from "@/components/admin/ui";
import { NewsForm } from "@/components/admin/news-form";
import { db } from "@/db";
import { newsPosts } from "@/db/schema";
import { updateNews, type NewsFormState } from "../actions";

export const dynamic = "force-dynamic";

export default async function EditNewsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [post] = await db
    .select()
    .from(newsPosts)
    .where(eq(newsPosts.id, id))
    .limit(1);

  if (!post) notFound();

  // Bind the post id into the update action.
  const action = async (prev: NewsFormState, formData: FormData) => {
    "use server";
    return updateNews(id, prev, formData);
  };

  return (
    <div className="p-8">
      <PageHeader title="Edit article" description={post.title} />
      <NewsForm action={action} post={post} />
    </div>
  );
}
