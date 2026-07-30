"use client";

export type AuthState = { user: null; loading: false; configured: false };

// Replace with a Firebase onAuthStateChanged subscription when the backend is connected.
export function useAuth(): AuthState {
  return { user: null, loading: false, configured: false };
}
