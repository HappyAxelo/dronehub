import { PageHeader } from "@/components/admin/ui";
import { DroneForm } from "@/components/admin/forms/drone-form";
import { createDrone } from "../actions";

export default function NewDronePage() {
  return (
    <div className="p-8">
      <PageHeader title="New aircraft" />
      <DroneForm action={createDrone} />
    </div>
  );
}
