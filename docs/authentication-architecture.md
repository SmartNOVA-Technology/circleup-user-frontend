# CU-AUTH-001 — Authentication architecture and shared layout

## Scope

Remove the development strip from the shared public layout and 404. Restore Login and Get started in the desktop and mobile navigation. Keep the approved public design and persisted theme preference. Add the shared, responsive authentication shell, common form states and real server-side contract adapters.

| Route | Contract behavior |
|---|---|
| /login | POST /api/v1/auth/login; only a real 200 token response establishes an access session. |
| /register | POST /api/v1/auth/register; only a real 202 gives generic acceptance; email verification required; no automatic login. |
| /verify-email | POST /api/v1/auth/verify-email with supplied link token; without a token uses POST /api/v1/auth/resend-verification. |
| /forgot-password | POST /api/v1/auth/forgot-password; generic acceptance only for actual 202. |
| /reset-password | POST /api/v1/auth/reset-password with a valid token and new password; no automatic login. |
| /account | Authenticated GET /api/v1/me; display only real ACTIVE account data; logout POST /api/v1/auth/logout. No fabricated workspace dashboard. |

## Design and data flow

Browser forms use Next.js server actions; the server calls the typed `@circleup/api` client generated from the pinned customer OpenAPI v0.13.0 contract. No browser-facing backend credentials, demo users, simulated endpoints, or fabricated success states. Next server actions are POST-only and use framework origin checks. Keep same-origin operation; do not expand allowed origins without review.

Configure `CIRCLEUP_API_ORIGIN` in the web application's server environment (HTTPS origin only, no path; local HTTP loopback permitted only with Next development mode). The backend has not yet been deployed. An unset/invalid origin or upstream failure returns a truthful, generic service-unavailable result instead of creating a session. Outbound calls have a timeout, no redirects, and no caching. Auth pages use no-referrer, no-store and noindex. Email action links must ultimately be configured by the backend to point to these frontend routes with the token query parameter; confirm provider link handling and redaction before release.

Set `CIRCLEUP_REGISTRATION_ENABLED=true` only after legal, privacy, registration and email-delivery approval. The reviewed policies remain drafts. The default is closed registration. The auth screen links to the documents without falsely treating draft text as active terms. No user credentials are logged or persisted in Web Storage.

The access cookie is HttpOnly, Secure outside development, SameSite=Lax, host-only with Path=/, expires at the backend's short lifetime (up to 600 seconds), and is not used as proof of identity without a server-side account response. A successful logout clears the cookie; rejected sessions redirect to login and the short-lived cookie expires automatically. Logout failure is surfaced instead of claiming a successful server revocation.

## Explicit remaining work

The initial session foundation intentionally does not persist/rotate the refresh credential. This means a user must sign in again after the short access lifetime. CU-AUTH-006 must implement a secure refresh lifecycle, concurrency/replay handling, logout-all, expiry handling and tests. CU-AUTH-002–005 refine individual flows and verify actual backend responses. CU-AUTH-007 builds workspace onboarding based on real account/workspace data. This ticket does not activate production registration or claim fully operational authentication without the backend, email delivery, legal approval and session work. Keep search indexing gates intact.

Local verification covers the production web build, typed contract, field validation, public and authentication route smoke tests, unauthenticated /account redirect, and no-backend service-unavailable behavior. It does not verify successful backend authentication, email transmission, refresh, revocation or deployment.
