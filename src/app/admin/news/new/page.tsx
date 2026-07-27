import { PageHeader } from "@/components/admin/ui";
import { NewsForm } from "@/components/admin/news-form";
import { createNews } from "../actions";

export default function NewNewsPage() {
  return (
    <div className="p-8">
      <PageHeader title="New article" description="Draft or publish a newsroom story." />
      <NewsForm action={createNews} />
    </div>
  );
}
