import { redirect } from "next/navigation";
import { externalLinks } from "@/config/external-links";
import { authMetadata } from "@/lib/auth/metadata";

export const metadata = authMetadata("Account Locked", "Recover access to a temporarily locked ProfitFlow account.");
export default function AccountLockedPage() { redirect(externalLinks.webApp); }
