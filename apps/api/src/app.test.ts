import { describe, expect, it } from "vitest";
import request from "supertest";
import { createApp } from "./app.js";

const protectedRoutes: Array<[ "GET" | "POST" | "PATCH", string ]> = [
  ["GET", "/api/auth/me"], ["GET", "/api/dashboard"],
  ["GET", "/api/products"], ["POST", "/api/products"],
  ["GET", "/api/products/000000000000000000000001"], ["PATCH", "/api/products/000000000000000000000001"],
  ["PATCH", "/api/products/000000000000000000000001/publish"],
  ["POST", "/api/products/000000000000000000000001/materials"],
  ["POST", "/api/products/000000000000000000000001/provenance"],
  ["POST", "/api/products/000000000000000000000001/service-records"],
  ["POST", "/api/products/000000000000000000000001/transfers"],
  ["POST", "/api/products/000000000000000000000001/disclosures"],
  ["POST", "/api/products/000000000000000000000001/chain-events"],
  ["GET", "/api/safety-notices"], ["POST", "/api/safety-notices"],
  ["PATCH", "/api/safety-notices/000000000000000000000001/status"],
  ["GET", "/api/safety-actions"], ["POST", "/api/safety-notices/000000000000000000000001/actions"],
  ["PATCH", "/api/safety-actions/000000000000000000000001/status"],
  ["GET", "/api/analytics/portfolio"], ["GET", "/api/analytics/products/000000000000000000000001"],
  ["GET", "/api/suppliers"], ["POST", "/api/suppliers"],
  ["GET", "/api/suppliers/000000000000000000000001/assessments"],
  ["POST", "/api/suppliers/000000000000000000000001/assessments"],
  ["PATCH", "/api/supplier-assessments/000000000000000000000001/review"],
  ["GET", "/api/regulatory-dossiers"],
  ["POST", "/api/products/000000000000000000000001/regulatory-dossiers"],
  ["PATCH", "/api/regulatory-dossiers/000000000000000000000001/review"],
  ["GET", "/api/warranties"], ["POST", "/api/products/000000000000000000000001/warranties"],
  ["GET", "/api/warranty-claims"], ["POST", "/api/warranties/000000000000000000000001/claims"],
  ["PATCH", "/api/warranty-claims/000000000000000000000001/status"],
  ["GET", "/api/take-backs"], ["POST", "/api/products/000000000000000000000001/take-backs"],
  ["PATCH", "/api/take-backs/000000000000000000000001/status"],
  ["GET", "/api/audit"], ["GET", "/api/audit/export"],
];

describe("ProductPass HTTP security boundary", () => {
  it("serves liveness without authentication", async () => {
    const response = await request(createApp()).get("/api/health/live");
    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({ status: "ok", service: "productpass-api" });
  });

  it("reports readiness with an explicit database state", async () => {
    const response = await request(createApp()).get("/api/health/ready");
    expect([200, 503]).toContain(response.status);
    expect(["ready", "not_ready"]).toContain(response.body.status);
    expect(["connected", "disconnected"]).toContain(response.body.database);
  });

  it.each(protectedRoutes)("rejects unauthenticated %s %s", async (method, path) => {
    const agent = request(createApp());
    const response = method === "GET" ? await agent.get(path)
      : method === "POST" ? await agent.post(path)
      : await agent.patch(path);
    expect(response.status).toBe(401);
    expect(response.body.error.code).toBe("UNAUTHORIZED");
  });

  it("rejects malformed bearer tokens", async () => {
    const response = await request(createApp()).get("/api/products")
      .set("Authorization", "Bearer malformed-token");
    expect(response.status).toBe(401);
    expect(response.body.error.code).toBe("UNAUTHORIZED");
  });

  it("keeps public passport lookup outside the protected tenant API boundary", async () => {
    const response = await request(createApp()).get("/api/public/passports/nonexistent-public-id");
    expect(response.status).toBe(404);
    expect(response.body.error.code).toBe("PASSPORT_NOT_FOUND");
  });

  it("returns a stable not-found response", async () => {
    const response = await request(createApp()).get("/missing");
    expect(response.status).toBe(404);
    expect(response.body.error.code).toBe("NOT_FOUND");
  });
});
