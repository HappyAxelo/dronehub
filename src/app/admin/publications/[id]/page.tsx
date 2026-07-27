import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { PageHeader } from "@/components/admin/ui";
import { PublicationForm } from "@/components/admin/forms/publication-form";
import { db } from "@/db";
import { publications } from "@/db/schema";
import { updatePublication, type FormState } from "../actions";

export const dynamic = "force-dynamic";

export default async function EditPublicationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [publication] = await db
    .select()
    .from(publications)
    .where(eq(publications.id, id))
    .limit(1);
  if (!publication) notFound();

  const action = async (p: FormState, fd: FormData) => {
    "use server";
    return updatePublication(id, p, fd);
  };

  return (
    <div className="p-8">
      <PageHeader title="Edit publication" description={publication.title} />
      <PublicationForm action={action} publication={publication} />
    </div>
  );
}
