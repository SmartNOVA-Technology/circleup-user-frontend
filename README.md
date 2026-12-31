# CircleUp user frontend

Independent customer-facing repository for SmartNOVA Vertex Technologies Limited. Next.js web and Expo iOS/Android, with frontend-only shared packages. The backend and management frontend remain independent repositories.

## CU-UF-001: foundation

This branch contains a responsive web and native welcome screen, shared provisional violet/white visual tokens, strict TypeScript, a generated customer-only OpenAPI client and checks. It does **not** implement login, workspace data, provider activation, or production readiness. No staff UI, Prisma, database connection, real customer data or credentials are included.

## MacBook setup

Use Node 22.23.2 (matching the established backend tooling; Node 24.3+ is also supported for development). Run from this repository's root:

```sh
nvm install && nvm use
npm ci
npm run dev:web       # http://localhost:3001
npm run dev:mobile    # Expo Metro for iOS/Android
```

The native app can run in an SDK-compatible simulator/device development environment. Native publishing, application identifiers, signing, and provider configuration are not part of this ticket.

## Contract source

See [contracts/source.json](contracts/source.json). The canonical v0.13.0 backend artifact is pinned to its exact Git commit and blob SHA, not a moving branch or historical alias. Of 159 backend business operations plus two liveness aliases, the projected customer contract retains **128 business operations (121 customer-bearer and seven public auth) plus two liveness aliases**. It excludes all management routes and security schemes and retains only reachable schemas. A registered route is not evidence that a gated feature is enabled. Files, privacy intake, external delivery, account lifecycle and voice notes require individual readiness review; live voice/video calls remain v1.1.

To reproduce the projection, obtain the exact pinned source artifact in a private local directory and run:

```sh
node scripts/project-contract.mjs /path/to/pinned-backend-contract.json
npm run generate:api
npm run check:api
```

The generator verifies the upstream Git blob before projecting. Contract upgrades require a new reviewed pin, generated diff and tests. Do not import code from sibling repositories or add guessed endpoints.

## Checks

```sh
npm run check:api
npm run typecheck
npm test
npm run build:web
npm run build:mobile
```

The welcome screen is explicitly a development preview, not a simulated authenticated session. No access/refresh credential persistence is implemented in CU-UF-001. CU-UF-002 will establish a reviewed server-side web session strategy and native secure credential storage, single-flight refresh rotation, session revocation and error handling before real auth UI integration.

## Proposed next tickets

- CU-UF-002: customer authentication, email verification, password recovery, own profile and workspace switcher.
- CU-UF-003: workspace lifecycle/member/invitation/ownership controls, plans, tasks, Today derived from authorized data, progress and role-aware actions.
- CU-UF-004: volunteer claim, helper consent/review and notifications.
- CU-UF-005: workspace chat, private DMs, blocking/reporting, realtime reconnect and cache revocation; task discussion and attachment state integration only when provider gates permit.
- CU-UF-006: moderation appeals, eligible privacy review UI only after activation approval, mobile deep-links/push plumbing, accessibility, cross-platform E2E and rollout review.

The original CU-UF-005 cross-platform validation scope remains required; the additional separation here is a proposed sequencing update to account for implemented backend communications. The backend is always the authorization authority. Do not expose disabled files/privacy/account lifecycle, invent a global task endpoint or automatic promotion, or conflate collaboration with task-assignee powers.

## CU-WEB-001: Public homepage

The web root (`/`) presents CircleUp with a responsive public navigation, sample
workspace illustration, personal/group/business use cases, core product features,
a three-step workflow and accessible FAQ disclosure controls. All navigation links
point to real in-page sections; there is no simulated registration or login. The
workspace illustration is static sample content, not an authenticated product
experience. External provider, attachment transport, lifecycle and production
release gates remain unchanged. Further public routes and account access require
separate review; the Expo mobile screen is not changed by this milestone.

### Public homepage redesign
See [CU-WEB-001 specification](docs/public-homepage-spec.md) for the approved Premium SaaS + Human-Centred direction, release boundaries and remaining integration gates. The homepage now uses a reusable public route-group layout and authentic editorial imagery representing individual life, group trips/get-togethers and teams.
