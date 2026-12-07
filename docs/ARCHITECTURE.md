# ProductPass architecture

## Milestone 1 boundary
The repository is an npm workspace monorepo with a React/TypeScript/Vite web application and an Express/TypeScript API backed by MongoDB/Mongoose.

## API baseline
- Zod validates environment configuration at process startup.
- Helmet, explicit CORS and a 1 MB JSON body limit provide a conservative HTTP baseline.
- Pino emits structured logs and redacts common credential fields.
- Liveness is independent of MongoDB; readiness reflects the MongoDB connection state.
- API errors use a stable JSON contract and avoid exposing internal exception details.

## Milestone 2 domain plan
Tenant-scoped product identities will link to material declarations, provenance events, repair/service history, ownership transfers and disclosure records. Public passport data will be explicitly published and separated from internal records. Source attribution and timestamps will accompany claims.

## Trust boundaries
- Client-supplied organization IDs must never establish tenant scope.
- Public views must expose only published/approved fields.
- Evidence should be stored as secure references or through a separately designed upload service; no arbitrary file upload is included in the foundation.
- Sustainability data is attributed information, not independent certification.

## Milestone 2 domain and API
- `/api/auth/*`: organization registration/login, refresh rotation, logout and current profile.
- `/api/products`: tenant-scoped product identity registry with search and pagination.
- `/api/products/:id/materials`: composition declarations; aggregate percentages are capped at 100%.
- `/api/products/:id/provenance`: sourcing, manufacturing, shipping, quality and circularity events.
- `/api/products/:id/service-records`: inspections, maintenance, repair and refurbishment history.
- `/api/products/:id/transfers`: ownership transfer history.
- `/api/products/:id/disclosures`: source-attributed product and sustainability claims.
- `/api/public/passports/:publicId`: published, explicitly public passport projection.

Every internal record is tenant-scoped using the authenticated membership. Public passport projections include only published product identity and records explicitly marked public. Source URLs for disclosures must use HTTPS. No file upload, QR image generation, external supplier integration, product scanning or independent certification is implemented in this milestone.

 
## Milestone 5 tamper-evident chain of custody
- **PassportChainOfCustodyEvent** is append-only and tenant/product scoped. Immutable fields include sequence, event type/time, location, counterparty, description, HTTPS reference, optional evidence SHA-256, public visibility, actor, previous hash and event hash.
- Unique `{organizationId, productId, sequence}` index serializes concurrent append attempts: duplicate-key collisions retry from the latest committed head.
- Hash input is a canonical ordered payload containing tenant, product, sequence, event data, actor and previous hash. Sequence 1 links to a 64-character zero genesis hash.
- Product detail verifies the full internal chain in sequence order. Verification fails on sequence gaps/reordering, previous-hash mismatch or payload digest mismatch.
- Public passport projection includes only explicitly public event fields and does not expose internal event hashes or private chain records.
- Event records have no update/delete endpoint. Corrective history is append-only; corrections are represented by a subsequent event.


## Milestone 6 supplier assurance boundary
- Supplier profiles and qualification assessments are tenant-owned records. No supplier-supplied organization identifier is accepted; all reads/writes bind to the authenticated principal's active membership.
- Assessment versions are append-only. The unique tenant/supplier/version index protects version identity; reviews use a conditional `status: submitted` update to prevent double decisions.
- Only owner/admin can approve or reject; supplier, manufacturer and authorized workspace roles can submit assessments. Every mutation emits an audit event.
- Evidence is metadata-only: HTTPS references, optional SHA-256 digests and expiry dates. The API neither uploads files nor fetches referenced URLs.


## Milestone 7 regulatory dossier boundary
- RegulatoryDossier records are tenant/product scoped and reject client-supplied organization identifiers. Product ownership is verified before creation.
- The unique organization/product/market/framework/version index protects immutable version identity; review decisions are terminal and use conditional updates.
- Only owner/admin can approve or reject; owner/admin/manufacturer can submit. Review rationale is mandatory and expired dossiers cannot be approved.
- Evidence is reference metadata only (HTTPS URL, optional SHA-256 digest and evidence expiry). The API never uploads or fetches evidence.
- Expiry-aware validity is projected at read time. A dossier being approved is an internal workflow decision, not an external regulatory certification.


## Milestone 8 warranty operations boundary
- WarrantyRegistration is tenant/product scoped with a unique tenant/serial index. Product ownership is checked before registration; organization and actor IDs are server-derived.
- Coverage eligibility is evaluated against server time and active registration status when a claim is submitted. Client timestamps cannot override coverage checks.
- WarrantyClaim stores immutable claim details and a server-generated claim number; status transitions are constrained and conditionally updated to prevent duplicate/concurrent decisions.
- Every registration, claim submission and state change emits an audit event. All reads and writes are filtered by authenticated membership organization ID.
- Evidence is an HTTPS reference only. No upload, remote fetch, payment, refund, or third-party adjudication integration is implemented.


## Milestone 9 circular take-back boundary
- TakeBackCase is tenant/product scoped with a unique tenant/case-number index and tenant/status/date and tenant/product/date query indexes. Product ownership is verified before opening a case.
- Case identity, return reason, channel and initial description are immutable. Tenant and actor IDs are derived from the authenticated principal, never accepted from the client.
- The workflow is forward-only: requested → received → assessed → processing → completed, with rejection permitted before processing. Conditional status updates guard concurrent transitions.
- Assessment requires a condition grade and inspection notes; processing requires a disposition. Recycling and parts-harvest completion requires recorded material names and positive recovered weights.
- Each transition appends case history and an audit event. Evidence is an HTTPS reference only; no uploads, URL fetching or third-party recycler verification occur.
- Recovered mass is deterministic aggregation of submitted weights, not a carbon, waste-diversion or environmental-performance score. Chain-of-custody events remain separately append-only and are not silently mutated by take-back updates.


## Milestone 10 governance and audit boundary
- AuditEvent tenant, actor, action, entity identity and metadata are immutable schema fields; no API update/delete path is exposed.
- Audit queries always constrain `organizationId` from the authenticated principal. Only owner/admin roles can search or export audit history.
- Query filters are bounded and validated: escaped text search, exact action/entity filters, ISO date windows, pagination capped at 100, and export capped at 5,000 records.
- Compound indexes support tenant-scoped chronological review and entity-specific timelines. CSV output is generated client-side from the bounded JSON snapshot and neutralizes spreadsheet formula-leading cells.
- Exported audit data is operational evidence, not a cryptographic signature, immutable external archive, legal opinion or compliance certification.
