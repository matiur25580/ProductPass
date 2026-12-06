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
