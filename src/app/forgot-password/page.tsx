import { redirect } from "next/navigation";
import { externalLinks } from "@/config/external-links";
import { authMetadata } from "@/lib/auth/metadata";

export const metadata = authMetadata("Reset Password", "Request password reset instructions for your ProfitFlow account.");
export default function ForgotPasswordPage() { redirect(externalLinks.webApp); }
