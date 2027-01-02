# CU-WEB-014 — Comprehensive public website audit

## Scope and release status

Audited the merged public web information architecture, using the premium SaaS + human-centred design direction already approved. This milestone does not implement registration, authentication, onboarding, payments, private workspace data, or support/rights-intake APIs. The website is a release candidate for a **protected review deployment**, not an authorization to launch the product or publish draft policies.

| Public page | Route | Production-build checks |
|---|---|---|
| Homepage | `/` | Pass |
| Features | `/features` | Pass |
| How it works | `/how-it-works` | Pass |
| Personal solutions | `/solutions/personal` | Pass |
| Group solutions | `/solutions/group` | Pass |
| Business solutions | `/solutions/business` | Pass |
| FAQ | `/faq` | Pass |
| Privacy and control | `/privacy-control` | Pass |
| Company | `/company` | Pass |
| Contact | `/contact` | Pass |
| Privacy Policy | `/privacy-policy` | Pass; draft |
| Terms of Service | `/terms` | Pass; draft |
| Acceptable Use Policy | `/acceptable-use` | Pass; draft |

## Changes

- Preserve the approved visual system, human photography, responsive layout, theme selector and backend-aligned copy. Add a truthful site-wide review notice.
- Shared client-side navigation uses Next links, active-page semantics, focus dismissal and Escape handling; preserve the skip link.
- Add custom missing-page recovery and scoped/global error recovery. Do not expose internal errors.
- Ensure unique title and description metadata, favicon, social-share imagery, and a robots.txt that disallows crawling. Use a validated Vercel deployment hostname when supplied; no invented canonical domain.
- Send noindex/nofollow, nosniff, referrer policy, framing protection and a baseline CSP (frame-ancestors, base-uri, object-src). Public-only permissions policy disables camera, microphone and location; revisit before implementing those product capabilities.
- Add `npm run check:public` to CI after the production web build. It checks all thirteen URLs, links/anchors, landmarks, metadata, draft labels, response headers, image assets, 404, robots and gzip-emitted JS/CSS budget.

## Local evidence

- API schema freshness, workspace TypeScript checks, seven unit tests, and the optimized Next.js build passed.
- Production HTTP smoke test: 13/13 routes served successfully; all internal route links and anchors resolved; favicon and social image returned correct media types. Missing route returns 404, robots disallows crawling, no sitemap is exposed.
- Initial desktop Chromium pass: 26 route/theme combinations at 1440px, no horizontal overflow, broken images/links, duplicate IDs, missing basic names, heading-level jumps or page errors observed. Approximate solid-background text contrast checks found no failures; gradients, images and other complex backgrounds are not covered.
- Final production Chromium pass: 130/130 route/theme/width combinations (320, 390, 768, 1024 and 1440px, light and dark); verified no overflow, missing images, page errors or missing main landmarks. Keyboard skip link, mobile menu and Escape dismissal, system theme and persisted selection, contact links, legal print layout and custom 404 passed.
- The emitted JS/CSS compressed budget is 186–193 KiB per route (270,000-byte ceiling), excluding imagery, HTML and runtime network overhead. This is a regression metric, not a Lighthouse or field Core Web Vitals score.

## Vercel review configuration

- Git repository: `SmartNOVA-Technology/circleup-user-frontend`; deploy the CU-WEB-014 review branch.
- Framework preset: Next.js; Root Directory: `web`. Include source files outside Root Directory for the npm workspaces and shared packages. Use the committed root npm lockfile and repository-compatible Node 22 or 24. Use framework build defaults.
- No backend credentials or public API configuration are required for this isolated public site.
- Verify HTTPS, deployment access protection, build status, thirteen public routes, 404, headers, robots and assets on the deployment URL. Noindex is not an access control; protect the review deployment explicitly. Do not point a production domain, enable indexing, or promote the review build until the release gates are approved.

## Release gates and limitations

- Legal drafts require the company's approval and qualified legal review before they take effect. Do not present them as operative. Confirm privacy/rights workflows, retention, third-party services, official contact details and legal effective dates against actual operations.
- Contact uses the provided support mailbox via mailto; delivery and response operations are not verified. No unimplemented form or data-submission endpoint is implied.
- Confirm canonical domain, launch approval, sitemap and search indexing policy before removing crawl/metadata guards.
- Independent cross-browser (Safari/Firefox), assistive technology, full WCAG audit, production CDN/field performance and monitoring remain unverified. Local Chromium checks do not certify accessibility or operational readiness.
- Error boundary implementations are built but not fault-injected in production. Baseline CSP is intentionally not a comprehensive strict CSP; reassess security and monitoring when authentication and private data arrive.

> CU-AUTH-001 supersedes the review banner and deferred account navigation; see [authentication architecture](authentication-architecture.md). The indexing and legal gates remain.
