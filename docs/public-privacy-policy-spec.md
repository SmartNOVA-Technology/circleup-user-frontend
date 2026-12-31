# CU-WEB-011 — Privacy Policy public route

## Implemented scope
- `/privacy-policy`: responsive, semantic long-form policy with anchor navigation, shared header/footer, light/dark palette, metadata and explicit noindex.
- Draft preview only; no effective date, assertion of compliance, cookie consent simulation, privacy request API activation or new data collection. Real email links use the owner-supplied support address and open an email draft; formal privacy intake remains gated.
- Link from shared Resources navigation and from the product privacy-and-control page. Keep existing noindex launch protection.

## Evidence
- Frontend `contracts/source.json`: pinned backend v0.13.0 commit `0f45104491d17e73dbaa971744dc2ad6c7c925fe`; schema, `docs/database/pii-register.md`, `docs/governance/BACKEND-EXIT-GATES.md`, `docs/privacy/cu-be-014a201-completion.md`, README. PII register explicitly leaves retention / erasure, lawful bases and backup expiry unresolved. Release register leaves intake, providers, legal proof and notice gates open. The public frontend currently stores only the explicit appearance preference in local storage and has no analytics integration in its code.
- Nigeria Data Protection Act 2023, especially ss. 25–27, 30–32, 34–38, 41–43 and 46: https://ndpc.gov.ng/wp-content/uploads/2024/03/Nigeria_Data_Protection_Act_2023.pdf
- NDPC General Application and Implementation Directive 2025, article 27: https://ndpc.gov.ng/wp-content/uploads/2025/03/NDP-ACT-GAID-2025-MARCH-20TH.pdf
- Proposed bases and notice wording are drafts, not existing approvals. Confirm applicable jurisdictions and qualified legal/privacy review.

## Release blockers (owner and privacy/legal review required)
1. Confirm legal controller identity, business address, applicable representative/DPO and verified privacy contact responsibilities.
2. Complete processing inventory and lawful-basis mapping for each purpose, including third-party sources, sensitive data, customer/business controller/processor roles and optional processing.
3. Approve data retention and deletion windows, authorized history, holds, backups and provider-copy disposition.
4. Confirm actual hosting/providers, recipient categories, locations, transfers and safeguards; audit cookies, local storage, hosting logs and analytics.
5. Approve age/guardian policies, automated decision handling, data-rights verification and fulfilment, complaint and change-notice procedures.
6. Approve wording and version/effective date, remove draft markers only after approval, activate intake/provider gates only via separately authorized backend milestones; keep search indexing disabled until public release approval.
