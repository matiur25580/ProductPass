# ProductPass API reference (current implementation)

All endpoints are prefixed with /api. This document describes the current merged implementation through Milestone 10. Except registration/login/refresh/logout, health checks and public passport lookup, requests require Authorization: Bearer accessToken. Protected tenant scope is resolved from the authenticated active membership; never trust a client-supplied organization identifier.

## Authentication
- `POST /auth/register` — `{name,email,password,organizationName}`; password minimum 12 characters.
- `POST /auth/login` — `{email,password}`.
- `POST /auth/refresh` — `{refreshToken}`; rotates the opaque refresh token.
- `POST /auth/logout` — `{refreshToken}`; revokes the presented refresh token.
- `GET /auth/me` — current user, organization and role.

## Products
- `GET /products?q=&status=&page=&limit=` — tenant-scoped search and pagination.
- `POST /products` — create product identity (`productCode,name,category`, optional brand/model/serial/batch/manufacture date/description).
- `GET /products/:id` — product and associated lifecycle records.
- `PATCH /products/:id` — update product identity.
- `PATCH /products/:id/publish` — `{status:"published"|"draft"|"archived"}`; requires at least one material declaration to publish.
- `POST /products/:id/materials` — material name, percentage, origin, recycled content and source reference. Combined declared percentages may not exceed 100.
- `POST /products/:id/provenance` — sourcing/manufacturing/quality/shipping/customs/repair/recycling event.
- `POST /products/:id/service-records` — inspection, maintenance, repair or refurbishment record.
- `POST /products/:id/transfers` — ownership transfer record.
- `POST /products/:id/disclosures` — source-attributed disclosure; source URL must be HTTPS.

## Public passport
- `GET /public/passports/:publicId` — published passport identity plus public materials, provenance, service history, latest recorded ownership transfer and non-expired public disclosures. The random public ID is suitable for use as a QR target; QR artwork generation is not included.

## Governance and security
Tenant scope is derived from active membership and never from a client-supplied organization ID. Roles gate product and lifecycle mutations. Public data is an explicit projection. Evidence URLs are references only; there is no upload endpoint. Disclosures remain attributed claims and are not independent certification.


## Circularity intelligence (Milestone 3)
- `GET /analytics/portfolio` — tenant-scoped portfolio completeness, product-level material coverage, recycled-content declarations, lifecycle/service activity, disclosure coverage and category distribution.
- `GET /analytics/products/:id` — one product's explainable portfolio intelligence record.
- Completeness is deterministic documentation coverage (identity 20%, materials up to 25%, provenance 20%, service history 15%, disclosures 10%, published status 10%). It is not an environmental-performance rating, regulatory assessment or certification.


## Safety and recall readiness (Milestone 4)
- `GET /safety-notices?status=` — tenant-scoped safety alerts, recalls, service bulletins and sustainability corrections.
- `POST /safety-notices` — create a draft notice using product codes and optional tenant-owned batch numbers.
- `PATCH /safety-notices/:id/status` — forward-only lifecycle: draft → published → closed. Reopening or skipping a state returns `409`. Only published notices appear on affected public passports.
- `GET /safety-actions?status=&noticeId=&page=&limit=` — tenant-scoped corrective-action register and open/in-progress/completed/overdue summary.
- `POST /safety-notices/:id/actions` — create a deadline-bound corrective action against a non-closed notice; supported types include containment, customer notification, repair, replacement, refund and investigation.
- `PATCH /safety-actions/:id/status` — forward-only action lifecycle: open → in progress → completed, with cancellation available from open/in-progress. Completion requires resolution notes; cancellation requires a reason. Evidence references must use HTTPS.
- Public passport lookup returns published notice title, severity, public summary, remediation instructions and publication date for matching product or batch.
- Public summaries are intentionally separate from internal descriptions; source links are HTTPS metadata only.


### Recall response controls
Corrective actions are scoped to the authenticated workspace and linked to an existing workspace safety notice. The register records responsible party, priority, due date, status, resolution notes and optional HTTPS evidence reference. State changes and creation are appended to the workspace audit trail. Closed notices cannot receive new actions; completed and cancelled actions are terminal. Overdue counts include open or in-progress actions whose due date has passed.

 
## Chain of custody (Milestone 5)
- `POST /products/:id/chain-events` — append a lifecycle event. Supported types: sourced, manufactured, quality_verified, shipped, received, transferred, repaired, refurbished, recycled, destroyed and other.
- `GET /products/:id` now includes `chainEvents` and `chainIntegrity` for the authenticated tenant.
- Every event is chained with SHA-256, a previous-event digest and unique per-product sequence. Concurrent sequence collisions retry; event records are append-only.
- HTTPS references and optional SHA-256 evidence digests are metadata only; no file upload is performed.
- `publiclyVisible=true` opts a safe event projection into the public passport; internal events and hashes remain private.
- Verification checks sequence continuity, previous hashes and event payload digests. A failed check reports the first broken sequence.


## Supplier assurance (Milestone 6)
- `GET /suppliers?status=&riskTier=&page=&limit=` — tenant-scoped supplier register.
- `POST /suppliers` — owner/admin/manufacturer creates a supplier (`supplierCode,legalName,country,category,contactName,contactEmail,riskTier`).
- `GET /suppliers/:id/assessments` — list versioned assessments for a tenant-owned supplier.
- `POST /suppliers/:id/assessments` — owner/admin/manufacturer/supplier submits a new immutable version (`scope,responses[],evidence[]`). Evidence includes label, HTTPS reference, optional SHA-256 and expiry date; no file upload or URL retrieval occurs.
- `PATCH /supplier-assessments/:id/review` — owner/admin approves or rejects a submitted assessment with at least 10 characters of rationale. A decision is terminal for that version; a later submission creates a new version.
- Supplier and assessment queries always use the authenticated membership's organization ID. Creation and submission actors are server-derived. Supplier creation and every submission/review are written to the audit trail.


## Regulatory market-access dossiers (Milestone 7)
- `GET /regulatory-dossiers?status=&marketCode=&productId=&page=&limit=` — tenant-scoped dossier register. Each item includes an expiry-aware `validityStatus` projection (`expired`, `valid`, `submitted`, or `rejected`).
- `POST /products/:id/regulatory-dossiers` — owner/admin/manufacturer submits a dossier for a product. Required fields: `marketCode,framework,requirement,assessmentNotes,validUntil,evidence[]`. Evidence requires a label and HTTPS reference; SHA-256 and evidence expiry are optional.
- `PATCH /regulatory-dossiers/:id/review` — owner/admin approves or rejects a submitted dossier with at least 10 characters of review rationale. Expired dossiers cannot be approved; review is conditional to prevent duplicate decisions.
- Dossiers are tenant-scoped using active membership context. New evidence or revised obligations create a new immutable version. All submissions and decisions are audited.
- Evidence references are metadata only; no file upload, URL fetching, regulatory-rule engine, or legal compliance certification is provided.


## Warranty entitlements & claims (Milestone 8)
- GET /warranties?productId=&status=&page=&limit= — tenant-scoped registrations with a computed coverageStatus (not_started, covered, expired or void).
- POST /products/:id/warranties — owner/admin/manufacturer registers coverage for an owned product (serialNumber, customerName, purchasedAt, coverageStartsAt, coverageEndsAt, terms, optional HTTPS evidenceUrl). Serial numbers are unique within a workspace.
- GET /warranty-claims?status=&warrantyId=&productId=&page=&limit= — tenant-scoped claim register.
- POST /warranties/:id/claims — owner/admin/manufacturer/service_partner submits a claim. Server verifies the registration belongs to the active tenant and coverage is active at submission time.
- PATCH /warranty-claims/:id/status — permitted roles advance claims through submitted → under_review → approved/rejected → fulfilled/closed. Every transition requires at least 10 characters of rationale and uses a conditional update to prevent concurrent decisions.
- Claim numbers and actor/tenant IDs are server-generated. Registration, claim submission and every decision are audited. HTTPS evidence references are metadata only; no upload or URL fetching is performed.
- This workflow records warranty administration; it is not legal adjudication, payment/refund processing or an external warranty-provider integration.


## Circular take-back & recovery (Milestone 9)
- `GET /take-backs?productId=&status=&page=&limit=` — tenant-scoped paginated take-back register; response includes computed `recoveredMassKg`.
- `POST /products/:id/take-backs` — owner/admin/manufacturer/service_partner opens a product-linked case (`returnReason,sourceChannel,description`, optional HTTPS `evidenceUrl`). Case number and tenant/actor scope are server-generated.
- `PATCH /take-backs/:id/status` — owner/admin/manufacturer/service_partner advances `requested → received → assessed → processing → completed`; requested/received/assessed cases may be rejected. Every transition requires at least 10 characters of rationale.
- Assessment transition requires `conditionGrade` and `assessmentNotes`; processing transition requires a `disposition` (`repair,refurbish,resell,recycle,parts_harvest,responsible_disposal`). Recycling/parts-harvest completion requires recorded `recoveredMaterials[]` with positive `weightKg` values.
- Case history records each state, actor, timestamp and rationale; all changes emit tenant audit events and use conditional state updates to prevent concurrent transitions.
- Recovered mass is the sum of recorded material weights, rounded to 0.001 kg. It is an operational quantity, not a lifecycle-impact calculation or recycler certification. Chain-of-custody events remain a separate append-only record.


## Governance audit explorer & evidence export (Milestone 10)
- `GET /audit?q=&action=&entityType=&from=&to=&page=&limit=` — owner/admin-only tenant-scoped audit search. Search matches action, entity type and entity ID; exact filters and ISO-8601 date bounds may be combined. Page size is capped at 100.
- `GET /audit/export?q=&action=&entityType=&from=&to=` — owner/admin-only filtered evidence snapshot. Returns audit records, total match count, export count, timestamp and a truncation flag; at most 5,000 records are returned per export.
- Audit event identity, tenant, actor, action, entity and metadata fields are marked immutable at the Mongoose schema boundary. Compound indexes support tenant/time and tenant/entity/time review.
- CSV is generated by the authenticated workspace from the bounded export response; spreadsheet formula-leading values are neutralized. The export is a point-in-time operational record, not a digital signature, external attestation or certification.



## Current route inventory and operational contracts

The route inventory below supplements the milestone-specific contracts above and reflects the Express router mounted by the API.

| Method | Path | Access / purpose |
|---|---|---|
| GET | /health/live | Public liveness |
| GET | /health/ready | Public MongoDB readiness; 503 while disconnected |
| GET | /public/passports/:publicId | Public published-passport projection |
| POST | /auth/register | Public workspace registration; creates owner membership |
| POST | /auth/login | Public credential login |
| POST | /auth/refresh | Public one-time refresh-token rotation |
| POST | /auth/logout | Public presented refresh-token revocation |
| GET | /auth/me | Authenticated current identity/workspace |
| GET | /dashboard | Authenticated workspace summary |
| GET / POST | /products | Product register / owner-admin-manufacturer create |
| GET / PATCH | /products/:id | Tenant-owned product detail / permitted identity update |
| PATCH | /products/:id/publish | Permitted product passport lifecycle update |
| POST | /products/:id/materials | Add material declaration |
| POST | /products/:id/provenance | Add provenance event |
| POST | /products/:id/service-records | Add service record |
| POST | /products/:id/transfers | Record ownership transfer |
| POST | /products/:id/disclosures | Add source-attributed disclosure |
| POST | /products/:id/chain-events | Append chain-of-custody event |
| GET / POST | /safety-notices | List / create safety notices |
| PATCH | /safety-notices/:id/status | Transition notice lifecycle |
| GET | /safety-actions | List corrective actions |
| POST | /safety-notices/:id/actions | Create corrective action |
| PATCH | /safety-actions/:id/status | Transition corrective action |
| GET | /analytics/portfolio | Tenant portfolio intelligence |
| GET | /analytics/products/:id | Tenant product intelligence |
| GET / POST | /suppliers | List / permitted supplier creation |
| GET / POST | /suppliers/:id/assessments | List / submit versioned supplier assessment |
| PATCH | /supplier-assessments/:id/review | Owner/admin assessment decision |
| GET | /regulatory-dossiers | Tenant dossier register |
| POST | /products/:id/regulatory-dossiers | Submit product dossier |
| PATCH | /regulatory-dossiers/:id/review | Owner/admin dossier decision |
| GET | /warranties | Tenant warranty register |
| POST | /products/:id/warranties | Register product warranty |
| GET | /warranty-claims | Tenant claim register |
| POST | /warranties/:id/claims | Submit claim during active coverage |
| PATCH | /warranty-claims/:id/status | Permitted claim lifecycle transition |
| GET | /take-backs | Tenant take-back register |
| POST | /products/:id/take-backs | Open product take-back case |
| PATCH | /take-backs/:id/status | Transition take-back case |
| GET | /audit | Owner/admin filtered, paginated audit search |
| GET | /audit/export | Owner/admin bounded evidence export (5,000 event maximum) |

## Cross-cutting behavior

- GET /health/ready reflects database connectivity and is not an end-to-end dependency check.
- Protected route handlers resolve the principal from the bearer token and active membership. Role restrictions apply to writes and governance exports as documented in the milestone sections.
- Tenant-owned child resources are queried with the principal's organization identifier; product and related resource IDs must resolve within that tenant.
- State-changing workflows use conditional updates to reject stale concurrent transitions with conflict responses where implemented.
- Audit events record relevant product, supplier, dossier, warranty, take-back and governance actions. Audit endpoints are owner/admin restricted.
- Input validation uses strict Zod schemas. Invalid payloads return 400 VALIDATION_ERROR; invalid or missing access tokens return 401 UNAUTHORIZED; role/authorization denials return 403; conflicting workflow state returns 409; unknown routes return 404 NOT_FOUND.
- The public passport is a deliberately limited projection and excludes internal tenant identifiers, internal-only lifecycle events, and non-public records.
- CSV spreadsheet-formula neutralization is applied to exported audit values. The JSON evidence export remains bounded and reports whether matching records were truncated.
- This route reference is not a claim of regulatory certification, external identity verification, third-party data attestation, penetration-test completion or production readiness.
