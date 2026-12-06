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
