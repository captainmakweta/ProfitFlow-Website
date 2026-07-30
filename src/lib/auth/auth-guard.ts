import { safeReturnPath } from "./auth-service";

export const authenticatedDestination = "/";

export type GuardDecision =
  | { status: "loading" }
  | { status: "allow" }
  | { status: "redirect"; destination: string };

/**
 * Future protected-route decision boundary.
 * Supply a verified server session after Firebase Admin/session cookies exist.
 * Public marketing pages must not call this guard.
 */
export function decideProtectedAccess(hasVerifiedSession: boolean | null, intendedPath: string): GuardDecision {
  if (hasVerifiedSession === null) return { status: "loading" };
  if (hasVerifiedSession) return { status: "allow" };
  const safePath = safeReturnPath(intendedPath, authenticatedDestination);
  return { status: "redirect", destination: `/login?returnTo=${encodeURIComponent(safePath)}` };
}

export function destinationForAuthenticatedVisitor(returnTo: string | null) {
  return safeReturnPath(returnTo, authenticatedDestination);
}
