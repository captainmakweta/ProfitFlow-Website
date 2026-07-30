import { redirect } from "next/navigation";
import { externalLinks } from "@/config/external-links";
import { authMetadata } from "@/lib/auth/metadata";

export const metadata = authMetadata("Check Your Email", "Review the next steps sent for your ProfitFlow account.");
export default function EmailSentPage() { redirect(externalLinks.webApp); }
