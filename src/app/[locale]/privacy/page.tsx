import { LegalLayout } from "@/components/legal/legal-document";
import { legalDocuments } from "@/data/legal-documents";
import { legalMetadata } from "@/lib/legal-metadata";

const document = legalDocuments.privacy;
export const metadata = legalMetadata(document);

export default function PrivacyPage() {
  return <LegalLayout document={document} />;
}
