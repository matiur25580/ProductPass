# ProductPass security test matrix

This matrix separates current automated checks from security properties that require authenticated, database-backed integration coverage. HTTP tests establish middleware behavior for anonymous traffic; they do not prove tenant isolation or role correctness for authenticated principals.

## Existing automated evidence

| Area | Evidence in repository | Demonstrates |
|---|---|---|
| Liveness/readiness | Supertest checks liveness and database readiness response shape | Stable health contracts; readiness status follows DB connectivity |
| Anonymous access boundary | Parameterized HTTP tests cover 38 protected route/method combinations | Missing bearer credentials are rejected before protected handlers |
| Token parsing | Malformed bearer token regression | Invalid token is rejected with 401 |
| Public passport projection | Route is mounted before the bearer-auth middleware; database-backed projection behavior is not exercised by the anonymous smoke suite | Public lookup is intentionally unauthenticated; field allowlist and tenant-safe projection still need integration tests |
| Routing/error contract | Unknown route regression | Stable 404 envelope |
| Domain state machines | Unit tests for recall, corrective action, supplier assessment, regulatory dossier, warranty claim and take-back transitions | Forward-only and terminal transition rules at helper level |
| Chain integrity | SHA-256 chain tests for valid chain, payload tampering and sequence gaps | Deterministic hash-chain verification behavior |
| Warranty/recovery calculations | Coverage-window boundary and recovered-mass tests | Inclusive coverage bounds and deterministic mass rounding |
| CI | Typecheck, test suite, production dependency audit and build | Automated quality gates for the reviewed revision |

## Protected HTTP coverage

The anonymous request matrix covers auth/me, dashboard, product list/create/detail/update/publish, materials, provenance, service records, transfers, disclosures, chain events, safety notice list/create/status, corrective-action list/create/status, portfolio and product analytics, supplier list/create/assessment list/submit/review, regulatory dossier list/create/review, warranty list/register/claim list/submit/status, take-back list/open/status, and audit search/export.

The matrix intentionally excludes public liveness/readiness, registration/login/refresh/logout and public passport lookup.

## Prioritized gaps

### P0 — required before sensitive production use
- Add database-backed cross-tenant tests for every organization-owned entity: products, materials, provenance, service records, transfers, disclosures, chain events, notices/actions, suppliers/assessments, dossiers, warranties/claims, take-back cases and audit events.
- Test object-ID substitution across tenants for nested product resources, supplier assessments, dossiers, warranty/claim records, take-back cases and audit exports.
- Add authenticated role-matrix tests for owner, admin, manufacturer, supplier, service_partner and viewer across every mutation, especially audit/export and review decisions.
- Verify no user can self-assign organization scope or escalate membership/role through request bodies, query strings or nested payloads.
- Test refresh-token rotation under concurrent reuse, expiry, logout, suspended membership and session revocation; verify password changes/session invalidation behavior if supported.
- Test tenant isolation of public passport projections and ensure internal-only records, batch details and tenant identifiers cannot leak.
- Exercise concurrent append to per-product chain sequence, duplicate-key retries, immutable update/delete restrictions and verification against deletion/reordering/altered metadata.
- Test race conditions for safety notice/action transitions, supplier and dossier decisions, warranty claims and take-back transitions; ensure audit events match only committed state changes.
- Test audit immutability at database level, tenant-scoped filter combinations and 5,000-record export cap/truncation.

### P1 — workflow and operational assurance
- Add authenticated end-to-end tests for registration/login/refresh/logout and each core lifecycle from creation through terminal state.
- Verify strict schema validation, HTTPS-only evidence references, SHA-256 format, expiry rules and cross-entity ownership for all nested resources.
- Test product publication preconditions and public projection field allowlists, including disclosure expiry and public/private traceability visibility.
- Test supplier assessment version uniqueness and immutable prior submissions; regulatory dossier versioning and expiry-aware approval.
- Test warranty serial uniqueness, inclusive coverage boundaries, void/expired claim rejection and duplicate claim status transitions.
- Test take-back assessment/disposition prerequisites, recovered-material limits and exact rounding for large/edge weights.
- Test audit date-range validation, escaped search input, CSV formula neutralization, CSV escaping and export truncation under large datasets.
- Test pagination limits, filter validation, regex search bounds and query timeout behavior.
- Test readiness during MongoDB disconnect, shutdown behavior, login/refresh abuse controls, rate limiting and structured-log secret redaction.

### P2 — resilience and governance
- Add property-based tests for lifecycle state machines, chain canonicalization and recovery calculations.
- Add backup/restore and disaster-recovery exercises for traceability and audit records.
- Define evidence retention, privacy erasure/legal hold and audit retention policy.
- Add SSO/MFA and lifecycle provisioning tests when those capabilities are implemented.
- Add external interoperability contract tests when verified standards integrations are introduced.

## Interpretation and limitations

The current tests are a baseline, not a security certification. Anonymous-route rejection does not establish authenticated tenant isolation, full RBAC correctness, penetration-test completion, digital-product-passport regulatory compliance, or production readiness. Close P0 gaps with database-backed integration coverage before making those claims.
