import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { PageHeader } from "@/components/admin/ui";
import { ResearchForm } from "@/components/admin/forms/research-form";
import { db } from "@/db";
import { researchProjects } from "@/db/schema";
import { updateProject, type FormState } from "../actions";

export const dynamic = "force-dynamic";

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [project] = await db
    .select()
    .from(researchProjects)
    .where(eq(researchProjects.id, id))
    .limit(1);
  if (!project) notFound();

  const action = async (p: FormState, fd: FormData) => {
    "use server";
    return updateProject(id, p, fd);
  };

  return (
    <div className="p-8">
      <PageHeader title="Edit project" description={project.title} />
      <ResearchForm action={action} project={project} />
    </div>
  );
}
