# ProfitFlow Authentication Architecture

## Routes

- `/login` — email/password sign-in, remember-me control, password recovery, and Google entry point.
- `/register` — account and business registration with trial information.
- `/forgot-password` — privacy-safe password-reset request.
- `/reset-password` — new-password validation and action-link error states.
- `/verify-email` — pending, verified, expired/error, resend, and sign-out states.
- `/email-sent` — privacy-conscious email instructions and resend countdown.
- `/account-locked` — account recovery actions without exposing lockout thresholds.
- `/session-expired` — safe reauthentication and home actions.
- `/auth/error` — sanitized authentication error recovery.

Every authentication route has `noindex, nofollow` metadata.

## Reusable components

- `AuthLayout` provides the responsive branded split screen.
- `AuthCard` provides consistent titles, descriptions, and form surfaces.
- `PasswordField` provides accessible password visibility.
- `PasswordStrength` displays live requirements and strength.
- `GoogleAuthButton` is the Google-provider integration entry point.
- `AuthMessage` provides animated, screen-reader-announced feedback.
- `AuthPage` composes each route-specific flow.

## Validation

Validation uses local typed functions without introducing form dependencies. Login requires a valid email and password. Registration requires name, business, email, international-format phone number, country selection, matching passwords, terms acceptance, and all password requirements:

- at least eight characters;
- uppercase and lowercase letters;
- a number;
- a special character.

Passwords are held only in transient React form state. They are not logged or written to browser storage.

## Firebase and Google integration status

Firebase is not installed or configured. `src/lib/firebase/client.ts` is the single initialization boundary for future work. `src/lib/auth/auth-service.ts` exposes the UI-facing operations and currently returns a sanitized `not-configured` error. Google sign-in uses the official Google icon and calls this same boundary; it is not currently operational.

When Firebase is added, use standard public client configuration only. Never add Admin SDK credentials, service-account JSON, private keys, or server secrets to client code.

## Password reset and email verification

Reset requests must return the same privacy-safe response whether an account exists or not. The current interface does not falsely report delivery when Firebase is absent. Reset and verification action links must be validated by Firebase before changing state. Expired and invalid links map to user-friendly errors without displaying provider codes.

## Session and redirect behavior

`src/lib/auth/auth-guard.ts` defines the future protected-route decision boundary. It distinguishes loading, allow, and redirect outcomes. `safeReturnPath` accepts only same-site paths beginning with a single `/`; protocol-relative, external, malformed, and backslash paths fall back safely.

Public marketing pages remain unprotected. Because there is no web dashboard yet, the temporary authenticated destination is `/`. After a dashboard exists, update `authenticatedDestination`. Signed-in-user redirects from `/login` and `/register` can only become active after a verified auth-state integration exists, preventing speculative redirect loops.

## Remaining backend work

1. Install the supported Firebase client SDK.
2. Configure authorized domains and Authentication providers.
3. Add public client environment variables.
4. Initialize Firebase once in `src/lib/firebase/client.ts`.
5. Implement the methods in `src/lib/auth/auth-service.ts`.
6. Subscribe to authentication state in `src/hooks/use-auth.ts`.
7. Add server-verified session cookies and protected-route enforcement.
8. Configure password reset, email verification, action URLs, and email templates.
9. Add backend/provider rate limits, abuse controls, and monitored audit events.
10. Test against Firebase emulators and the intended production project.

## Required environment variables

Names depend on the final Firebase setup. Typical public client variables include:

- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`

Do not place actual values in documentation. Any server-side session or Admin SDK configuration must use server-only environment variables and must never use the `NEXT_PUBLIC_` prefix.
