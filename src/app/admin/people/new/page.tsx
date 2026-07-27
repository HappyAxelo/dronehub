import { PageHeader } from "@/components/admin/ui";
import { PersonForm } from "@/components/admin/forms/person-form";
import { createPerson } from "../actions";

export default function NewPersonPage() {
  return (
    <div className="p-8">
      <PageHeader title="New person" />
      <PersonForm action={createPerson} />
    </div>
  );
}
