import { PageHeader } from "@/components/admin/ui";
import { PublicationForm } from "@/components/admin/forms/publication-form";
import { createPublication } from "../actions";

export default function NewPublicationPage() {
  return (
    <div className="p-8">
      <PageHeader title="New publication" />
      <PublicationForm action={createPublication} />
    </div>
  );
}
