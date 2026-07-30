export type AuthErrorKind = "invalid-credentials" | "network" | "account-locked" | "email-unverified" | "rate-limited" | "unavailable" | "not-configured";

export class AuthServiceError extends Error {
  constructor(public kind: AuthErrorKind) {
    super(kind);
    this.name = "AuthServiceError";
  }
}

export const authMessages: Record<AuthErrorKind, string> = {
  "invalid-credentials": "The email or password is incorrect. Check your details and try again.",
  network: "We couldn’t reach the sign-in service. Check your connection and try again.",
  "account-locked": "This account is temporarily locked. Reset your password or contact support.",
  "email-unverified": "Please verify your email address before signing in.",
  "rate-limited": "Too many requests were made. Please wait before trying again.",
  unavailable: "Authentication is temporarily unavailable. Please try again later.",
  "not-configured": "Online account access is not connected on this website yet.",
};

// Firebase is intentionally not imported or initialized here until the SDK and public client configuration exist.
const notConfigured = async (): Promise<never> => {
  await Promise.resolve();
  throw new AuthServiceError("not-configured");
};

export const authService = {
  signIn: (...input: [string, string, boolean]) => { void input; return notConfigured(); },
  register: (...input: [Record<string, string | boolean>]) => { void input; return notConfigured(); },
  signInWithGoogle: () => notConfigured(),
  requestPasswordReset: (...input: [string]) => { void input; return notConfigured(); },
  updatePassword: (...input: [string]) => { void input; return notConfigured(); },
  resendVerification: () => notConfigured(),
  checkVerification: () => notConfigured(),
  signOut: () => Promise.resolve(),
};

export function safeReturnPath(value: string | null, fallback = "/") {
  if (!value || !value.startsWith("/") || value.startsWith("//") || value.includes("\\")) return fallback;
  try {
    const url = new URL(value, "https://profitflow.local");
    return url.origin === "https://profitflow.local" ? `${url.pathname}${url.search}${url.hash}` : fallback;
  } catch {
    return fallback;
  }
}
