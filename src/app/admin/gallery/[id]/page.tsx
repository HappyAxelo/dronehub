import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { PageHeader } from "@/components/admin/ui";
import { GalleryForm } from "@/components/admin/forms/gallery-form";
import { db } from "@/db";
import { galleryItems } from "@/db/schema";
import { updateGalleryItem, type FormState } from "../actions";

export const dynamic = "force-dynamic";

export default async function EditGalleryItemPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [item] = await db
    .select()
    .from(galleryItems)
    .where(eq(galleryItems.id, id))
    .limit(1);
  if (!item) notFound();

  const action = async (p: FormState, fd: FormData) => {
    "use server";
    return updateGalleryItem(id, p, fd);
  };

  return (
    <div className="p-8">
      <PageHeader title="Edit gallery item" description={item.title ?? undefined} />
      <GalleryForm action={action} item={item} />
    </div>
  );
}
