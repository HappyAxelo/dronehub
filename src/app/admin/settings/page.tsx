import { PageHeader } from "@/components/admin/ui";
import { SettingsForm } from "@/components/admin/forms/settings-form";
import { getSiteSettingsRow } from "@/lib/settings";

export const dynamic = "force-dynamic";

export default async function SettingsAdminPage() {
  const row = await getSiteSettingsRow();

  return (
    <div className="p-8">
      <PageHeader
        title="Site Settings"
        description="Logo, identity, contact details and homepage text — edited live, no code."
      />
      <SettingsForm row={row} />
    </div>
  );
}
