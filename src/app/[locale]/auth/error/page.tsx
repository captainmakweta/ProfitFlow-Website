import { redirect } from "next/navigation";
import { externalLinks } from "@/config/external-links";
import { authMetadata } from "@/lib/auth/metadata";

export const metadata = authMetadata("Authentication Error", "Get help completing authentication with ProfitFlow.");
export default function AuthenticationErrorPage() { redirect(externalLinks.webApp); }
