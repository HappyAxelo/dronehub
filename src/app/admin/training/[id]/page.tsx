import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { PageHeader } from "@/components/admin/ui";
import { ProgramForm } from "@/components/admin/forms/program-form";
import { db } from "@/db";
import { trainingPrograms } from "@/db/schema";
import { updateProgram, type FormState } from "../actions";

export const dynamic = "force-dynamic";

export default async function EditProgramPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [program] = await db
    .select()
    .from(trainingPrograms)
    .where(eq(trainingPrograms.id, id))
    .limit(1);
  if (!program) notFound();

  const action = async (p: FormState, fd: FormData) => {
    "use server";
    return updateProgram(id, p, fd);
  };

  return (
    <div className="p-8">
      <PageHeader title="Edit program" description={program.title} />
      <ProgramForm action={action} program={program} />
    </div>
  );
}
