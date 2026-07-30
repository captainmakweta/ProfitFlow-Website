import { redirect } from "next/navigation";
import { externalLinks } from "@/config/external-links";
import { authMetadata } from "@/lib/auth/metadata";

export const metadata = authMetadata("Verify Email", "Verify your email address for your ProfitFlow account.");
export default function VerifyEmailPage() { redirect(externalLinks.webApp); }
