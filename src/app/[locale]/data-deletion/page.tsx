import Link from "next/link";
import { LegalLayout } from "@/components/legal/legal-document";
import { legalDocuments } from "@/data/legal-documents";
import { legalMetadata } from "@/lib/legal-metadata";

const document = legalDocuments["data-deletion"];
export const metadata = legalMetadata(document);

export default function DataDeletionPage() {
  return (
    <>
      <LegalLayout document={document} />
      <div className="border-t border-[color:var(--border)] bg-white px-4 py-10 text-center print:hidden">
        <h2 className="text-2xl font-extrabold">Request Account Deletion</h2>
        <p className="mx-auto mt-2 max-w-2xl text-sm leading-7 text-slate-600">Contact us from the email connected to your account, include your business name, and clearly request account deletion.</p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <a href="mailto:privacy@profitflowafrica.com?subject=Delete%20My%20ProfitFlow%20Account" className="inline-flex min-h-12 items-center justify-center rounded-full bg-[color:var(--primary)] px-6 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:opacity-90">
            Email Support
          </a>
          <a href="https://wa.me/255747461440" className="inline-flex min-h-12 items-center justify-center rounded-full border border-emerald-600 bg-white px-6 text-sm font-bold text-emerald-700 transition hover:bg-emerald-50">
            Chat on WhatsApp
          </a>
          <Link href="/privacy" className="inline-flex min-h-12 items-center justify-center rounded-full border border-slate-200 bg-white px-6 text-sm font-bold text-slate-800 transition hover:border-indigo-300">
            Read Privacy Policy
          </Link>
        </div>
      </div>
    </>
  );
}
