import { redirect } from "next/navigation";
import { externalLinks } from "@/config/external-links";
import { authMetadata } from "@/lib/auth/metadata";

export const metadata = authMetadata("Create Account", "Create a ProfitFlow account and begin your free trial.");
export default function RegisterPage() { redirect(externalLinks.webApp); }
