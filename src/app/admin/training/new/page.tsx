import { PageHeader } from "@/components/admin/ui";
import { ProgramForm } from "@/components/admin/forms/program-form";
import { createProgram } from "../actions";

export default function NewProgramPage() {
  return (
    <div className="p-8">
      <PageHeader title="New training program" />
      <ProgramForm action={createProgram} />
    </div>
  );
}
