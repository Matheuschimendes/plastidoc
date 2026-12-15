import { notFound } from "next/navigation";
import { demoDescriptions } from "@/lib/demo-descriptions";
import { emptyDocumentMetadata } from "@/lib/surgical-document";
import { DocumentWorkspace } from "@/app/components/documents/DocumentWorkspace";

export default async function DescriptionDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const description = demoDescriptions.find((item) => item.id === id);
  if (!description) notFound();

  return <DocumentWorkspace initialDocument={{
    id: description.id,
    title: description.title,
    status: description.status,
    createdAt: description.createdAt,
    metadata: { ...emptyDocumentMetadata, surgeonName: description.doctor },
    content: description.content,
    observations: "",
  }} />;
}
