import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { PageHeader } from "@/components/admin/ui";
import { PartnerForm } from "@/components/admin/forms/partner-form";
import { db } from "@/db";
import { partners } from "@/db/schema";
import { updatePartner, type FormState } from "../actions";

export const dynamic = "force-dynamic";

export default async function EditPartnerPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [partner] = await db.select().from(partners).where(eq(partners.id, id)).limit(1);
  if (!partner) notFound();

  const action = async (p: FormState, fd: FormData) => {
    "use server";
    return updatePartner(id, p, fd);
  };

  return (
    <div className="p-8">
      <PageHeader title="Edit partner" description={partner.name} />
      <PartnerForm action={action} partner={partner} />
    </div>
  );
}
