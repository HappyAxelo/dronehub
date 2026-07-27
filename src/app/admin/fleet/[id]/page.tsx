import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { PageHeader } from "@/components/admin/ui";
import { DroneForm } from "@/components/admin/forms/drone-form";
import { db } from "@/db";
import { droneFleet } from "@/db/schema";
import { updateDrone, type FormState } from "../actions";

export const dynamic = "force-dynamic";

export default async function EditDronePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [drone] = await db.select().from(droneFleet).where(eq(droneFleet.id, id)).limit(1);
  if (!drone) notFound();

  const action = async (p: FormState, fd: FormData) => {
    "use server";
    return updateDrone(id, p, fd);
  };

  return (
    <div className="p-8">
      <PageHeader title="Edit aircraft" description={drone.name} />
      <DroneForm action={action} drone={drone} />
    </div>
  );
}
