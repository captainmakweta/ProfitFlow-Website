import { redirect } from "next/navigation";
import { externalLinks } from "@/config/external-links";
import { authMetadata } from "@/lib/auth/metadata";

export const metadata = authMetadata("Create New Password", "Create a new password for your ProfitFlow account.");
export default function ResetPasswordPage() { redirect(externalLinks.webApp); }
