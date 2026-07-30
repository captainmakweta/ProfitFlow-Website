import { redirect } from "next/navigation";
import { externalLinks } from "@/config/external-links";
import { authMetadata } from "@/lib/auth/metadata";

export const metadata = authMetadata("Session Expired", "Sign in again to continue using ProfitFlow.");
export default function SessionExpiredPage() { redirect(externalLinks.webApp); }
