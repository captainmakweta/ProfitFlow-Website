import type { Metadata } from "next";
import { SupportContactPage } from "@/components/support/support-contact-page";

export const metadata: Metadata = { title: "Contact | ProfitFlow Support", description: "Contact ProfitFlow support by WhatsApp, email, or support request." };

export default function ContactSupportPage() {
  return <SupportContactPage />;
}
