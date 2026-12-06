# ProductPass API (Milestone 2)

All endpoints are prefixed with `/api`. Except the registration/login/refresh/logout endpoints and public passport lookup, requests require `Authorization: Bearer <accessToken>`.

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
