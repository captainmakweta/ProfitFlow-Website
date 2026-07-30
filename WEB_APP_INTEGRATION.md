# ProfitFlow Web App Integration

Last verified: July 30, 2026

## Architecture

The Next.js project is the public ProfitFlow marketing website. Account creation, authentication, password recovery, subscriptions, and business management remain in the separately hosted Flutter Web application.

All marketing-site links that open the application follow this flow:

1. `src/config/external-links.ts` reads and validates the public environment variable.
2. `src/components/ui/web-app-link.tsx` renders the application link and provides immediate “Opening ProfitFlow…” feedback.
3. The shared `Button` component delegates web-app destinations to `WebAppLink`.
4. Header, footer, login gateway, pricing, contact, support, homepage, Features, About, 404, and other conversion actions use the shared behavior.

The destination opens in the same browser tab.

## URL safety

The configured value is parsed with the platform `URL` parser. It is accepted only when it:

- is a valid absolute URL;
- uses HTTPS;
- does not contain an embedded username or password.

Missing, malformed, non-HTTPS, or credential-bearing values fall back to the official Firebase Hosting URL.

## Environment variable

Add the following value to the deployment environment:

```text
NEXT_PUBLIC_PROFITFLOW_WEB_APP_URL=https://profitflow-27e52.web.app
```

The same example is present in `.env.example`. This is a public destination URL, not a secret credential.

Because `NEXT_PUBLIC_` variables are included in the browser bundle at build time, rebuild and redeploy the marketing website after changing the value.

## Changing the web app URL

No component changes are required. Update only the deployment environment variable, rebuild, and redeploy.

For example:

```text
NEXT_PUBLIC_PROFITFLOW_WEB_APP_URL=https://app.profitflowapp.com
```

## Future custom-domain migration

Before switching to `https://app.profitflowapp.com`:

1. Configure and verify the domain on the Flutter Web hosting platform.
2. Confirm HTTPS is active and the certificate is valid.
3. Confirm Firebase Authentication authorizes the custom domain where required.
4. Test sign-in, account creation, password recovery, and subscription flows on the custom domain.
5. Update `NEXT_PUBLIC_PROFITFLOW_WEB_APP_URL`.
6. Rebuild and redeploy this marketing website.
7. Re-run the integration checklist below.

## Primary files modified

- `.env.example`
- `src/config/external-links.ts`
- `src/components/ui/web-app-link.tsx`
- `src/components/ui/button.tsx`
- `src/constants/navigation.ts`
- `src/components/layout/site-header.tsx`
- `src/components/layout/site-footer.tsx`
- `src/app/login/page.tsx`
- `src/app/not-found.tsx`
- `src/components/sections/contact-content.tsx`
- `src/components/support/support-home.tsx`
- Pricing and conversion section components that use `externalLinks.webApp`

Legacy marketing authentication routes redirect to the same validated centralized destination.

## Testing checklist

- [x] Desktop navbar Login points to the configured app URL.
- [x] Mobile navbar Login points to the configured app URL.
- [x] Desktop and mobile Get Started actions point to the configured app URL.
- [x] Footer Login points to the configured app URL.
- [x] Login gateway Open App, Create Account, and Forgot Password actions use the shared link.
- [x] All five pricing-plan actions point to the configured app URL.
- [x] Contact page trial and existing-account actions point to the configured app URL.
- [x] Support page sign-in action points to the configured app URL.
- [x] 404 Login points to the configured app URL.
- [x] App-opening links display immediate loading feedback.
- [x] Source audit finds the Firebase Hosting URL only in centralized configuration and `.env.example`.
- [x] ESLint passes.
- [x] Next.js production build passes.

## Verification boundary

This integration verifies the marketing website’s generated destinations and redirect behavior. It does not certify that every Flutter Web application feature, Firebase authentication flow, payment flow, or mobile/backend function is operational. Those application flows require separate end-to-end testing at the configured deployment URL.
