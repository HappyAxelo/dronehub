import { PageHeader } from "@/components/admin/ui";
import { GalleryForm } from "@/components/admin/forms/gallery-form";
import { createGalleryItem } from "../actions";

export default function NewGalleryItemPage() {
  return (
    <div className="p-8">
      <PageHeader title="New gallery item" />
      <GalleryForm action={createGalleryItem} />
    </div>
  );
}
