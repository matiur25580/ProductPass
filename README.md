# ProductPass

Digital product passport and circular lifecycle intelligence platform.

ProductPass creates traceable digital records for physical products, connecting product identity, materials, provenance, repair events, ownership and sustainability disclosures across the lifecycle.

## Technology
- React, TypeScript and Vite
- Node.js, Express and TypeScript
- MongoDB and Mongoose
- Zod environment validation, Pino logging, Helmet and explicit CORS
- Vitest and Supertest
- Docker Compose and GitHub Actions

## Getting started
1. Copy `.env.example` to `.env` and configure values.
2. Start MongoDB locally or run `docker compose up --build`.
3. Run `npm install`.
4. Run `npm run dev` for API and frontend workspaces.

API liveness: `GET /api/health/live`; readiness: `GET /api/health/ready`.

## Milestones
- **M1 — Engineering foundation:** monorepo, API baseline, frontend shell, tests, Docker and CI.
- **M2 — Digital passport operations:** product registry, materials, provenance, service history, ownership and public passport views.

Public product claims require source attribution and are not independent certification.


## Milestone 4 — Recall response & corrective-action assurance
- Forward-only safety notice publication and closure lifecycle with concurrency protection.
- Tenant-scoped corrective-action register linked to product safety notices.
- Responsible party, priority, due date, action type and HTTPS evidence references.
- Audited action state transitions with mandatory completion/cancellation rationale.
- Open, in-progress, completed and overdue operational metrics in the workspace.

 
## Milestone 5 — Tamper-evident chain of custody
- Append-only product traceability events for sourcing, manufacture, quality verification, shipment, receipt, transfer, repair, refurbishment, recycling and end-of-life.
- Each event includes actor, event time, counterparty/location, HTTPS evidence reference and optional evidence SHA-256.
- Per-product SHA-256 hash chaining with a unique sequential index and genesis hash.
- Duplicate-key retry protects concurrent appends from creating duplicate sequence numbers.
- Tenant-scoped integrity verification detects payload tampering, missing events and broken hash links.
- Public passports show only events explicitly marked public; internal events remain private.
- Corrections are recorded as new events; no event update/delete API is provided.


## Milestone 6 — Supplier assurance & qualification
- Tenant-scoped supplier register with risk tier, supplier identity and contact metadata.
- Versioned supplier qualification assessments with structured responses and HTTPS evidence references plus optional SHA-256 digests.
- Owner/admin review decisions (approved/rejected) with mandatory rationale; assessment submissions remain immutable and resubmission creates a new version.
- Server-derived workspace scope, role-gated create/review actions and append-only audit events. Evidence is metadata only; no upload or remote fetch.


## Milestone 7 — Regulatory compliance & market access dossiers
- Product- and tenant-scoped compliance dossiers by target market/jurisdiction and regulatory framework.
- Immutable dossier versions with requirement statements, assessment notes, HTTPS evidence references, optional SHA-256 digests and validity dates.
- Owner/admin review decisions with mandatory rationale; expired evidence cannot be approved.
- Tenant-scoped dossier register with market/status filters and expiry-aware validity projection. ProductPass records evidence and workflow decisions; it does not provide legal advice or certify compliance.


## Milestone 8 — Warranty entitlement & claims operations
- Tenant-scoped warranty registrations tied to an owned product and serial number, with customer, purchase date, coverage window, terms and HTTPS evidence reference.
- Claim eligibility is checked server-side against active coverage dates at submission time; out-of-window and void registrations cannot receive claims.
- Claim workflow: submitted → under review → approved/rejected → fulfilled/closed, with conditional transitions and mandatory decision rationale.
- Tenant-scoped searchable/paginated warranty and claim registers, unique workspace serial/claim identifiers, role-gated operations and append-only audit events.
- Warranty evidence is reference metadata only. ProductPass does not adjudicate legal rights, process refunds, upload files or fetch external URLs.


## Milestone 9 — Circular take-back & recovery operations
- Product-linked, tenant-scoped take-back cases for end-of-use returns, defects, upgrades, recalls and retailer/service/collection channels.
- Controlled intake → receipt → assessment → processing → completion workflow, with rejection paths and conditional state updates.
- Condition grading, inspection notes and explicit disposition decisions: repair, refurbish, resell, recycle, parts harvest or responsible disposal.
- Recycling and parts-harvest completion requires material-level recovered weights; the register reports recorded recovered mass without asserting environmental impact.
- Case history, actor attribution, audit events, server-generated case numbers and HTTPS evidence references. No file upload or remote fetch.


## Milestone 10 — Governance audit explorer & evidence export
- Owner/admin audit explorer with tenant-scoped search, exact action/entity filters, date windows and bounded pagination.
- Filter-matched CSV evidence snapshots with a 5,000-event export cap, visible truncation signal and spreadsheet-formula neutralization.
- Audit records use immutable event fields and compound organization/time indexes for common review queries.
- No cross-tenant access, audit mutation endpoint, external compliance attestation or cryptographic signature is implied by the export.


---

## Enterprise project guide

### Product positioning
Product lifecycle teams connect identity, materials, provenance, service history, safety, supplier assurance, warranty and circular recovery records.

### Capability map
- Digital product passport overview
- Product identity registry
- Materials and composition
- Provenance and chain of custody
- Product service history
- Safety notice and recall response
- Corrective action assurance
- Supplier qualification
- Regulatory market dossiers
- Warranty and claims operations
- Circular take-back and recovery
- Governance audit explorer

### Architecture and engineering approach
Build on the repository's existing React, TypeScript, Express and MongoDB/Mongoose foundation. Keep domain rules and authorization in the API, validate untrusted input at boundaries, and preserve tenant scope and auditable workflow decisions where implemented.

### Security and operational guidance
- Keep production secrets outside source control; use managed secret injection and HTTPS.
- Apply least privilege, bounded pagination, validated lifecycle transitions and server-side authorization.
- Treat the frontend as a user-experience layer, not a security boundary.
- The feature and integration boundaries documented in the milestone notes remain authoritative.

### Quality gates
Run the repository's documented typecheck, test, lint/format and build commands before release. Verify CI against the exact commit being reviewed.

### Industry-aligned roadmap candidates
Potential future investments include SSO/MFA, lifecycle-based provisioning, event-driven integrations with retry/idempotency contracts, richer observability and service objectives, accessibility verification, retention controls, recovery exercises and threat-model review. These are candidates, not claims of delivered functionality.

## Illustrative dashboard gallery
The 12 dashboard concepts below are arranged in a **single vertical column**. All records, counts and chart values are fictional sample data. These are illustrative mockups, not captured product screenshots, live metrics or proof that every pictured workflow is implemented.

![ProductPass — 12 illustrative dashboard concepts](docs/assets/dashboard-gallery.svg)

1. **Digital product passport overview** — A concept view showing the workflow context, operational signals and review priorities for digital product passport overview.
2. **Product identity registry** — A concept view showing the workflow context, operational signals and review priorities for product identity registry.
3. **Materials and composition** — A concept view showing the workflow context, operational signals and review priorities for materials and composition.
4. **Provenance and chain of custody** — A concept view showing the workflow context, operational signals and review priorities for provenance and chain of custody.
5. **Product service history** — A concept view showing the workflow context, operational signals and review priorities for product service history.
6. **Safety notice and recall response** — A concept view showing the workflow context, operational signals and review priorities for safety notice and recall response.
7. **Corrective action assurance** — A concept view showing the workflow context, operational signals and review priorities for corrective action assurance.
8. **Supplier qualification** — A concept view showing the workflow context, operational signals and review priorities for supplier qualification.
9. **Regulatory market dossiers** — A concept view showing the workflow context, operational signals and review priorities for regulatory market dossiers.
10. **Warranty and claims operations** — A concept view showing the workflow context, operational signals and review priorities for warranty and claims operations.
11. **Circular take-back and recovery** — A concept view showing the workflow context, operational signals and review priorities for circular take-back and recovery.
12. **Governance audit explorer** — A concept view showing the workflow context, operational signals and review priorities for governance audit explorer.


## API and security references
- [Current API reference](docs/API.md) — route inventory, lifecycle contracts, access boundaries and integration limitations.
- [Security test matrix](docs/security-test-matrix.md) — existing automated evidence and prioritized tenant-isolation/RBAC test gaps.
