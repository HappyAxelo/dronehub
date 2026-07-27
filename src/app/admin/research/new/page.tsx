import { PageHeader } from "@/components/admin/ui";
import { ResearchForm } from "@/components/admin/forms/research-form";
import { createProject } from "../actions";

export default function NewProjectPage() {
  return (
    <div className="p-8">
      <PageHeader title="New research project" />
      <ResearchForm action={createProject} />
    </div>
  );
}
