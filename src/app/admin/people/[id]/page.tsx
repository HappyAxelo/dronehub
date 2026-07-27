import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { PageHeader } from "@/components/admin/ui";
import { PersonForm } from "@/components/admin/forms/person-form";
import { db } from "@/db";
import { faculty } from "@/db/schema";
import { updatePerson, type FormState } from "../actions";

export const dynamic = "force-dynamic";

export default async function EditPersonPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [person] = await db.select().from(faculty).where(eq(faculty.id, id)).limit(1);
  if (!person) notFound();

  const action = async (p: FormState, fd: FormData) => {
    "use server";
    return updatePerson(id, p, fd);
  };

  return (
    <div className="p-8">
      <PageHeader title="Edit person" description={person.name} />
      <PersonForm action={action} person={person} />
    </div>
  );
}
