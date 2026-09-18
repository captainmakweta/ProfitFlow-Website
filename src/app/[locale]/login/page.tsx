import type { Metadata } from "next";
import { AuthGateway } from "@/components/auth/auth-gateway";

export const metadata: Metadata = {
  title: "Login | ProfitFlow",
  description: "Securely access your ProfitFlow workspace.",
  alternates: { canonical: "/login" },
  openGraph: {
    title: "Login | ProfitFlow",
    description: "Securely access your ProfitFlow workspace.",
    url: "/login",
  },
  twitter: {
    card: "summary",
    title: "Login | ProfitFlow",
    description: "Securely access your ProfitFlow workspace.",
  },
};

export default function LoginPage() {
  return <AuthGateway />;
}
