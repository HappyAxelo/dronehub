import { PageHeader } from "@/components/admin/ui";
import { PartnerForm } from "@/components/admin/forms/partner-form";
import { createPartner } from "../actions";

export default function NewPartnerPage() {
  return (
    <div className="p-8">
      <PageHeader title="New partner" />
      <PartnerForm action={createPartner} />
    </div>
  );
}
