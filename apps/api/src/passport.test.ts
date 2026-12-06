import {describe,it,expect} from "vitest";
import request from "supertest";
import {createApp} from "./app.js";
describe("ProductPass tenant API boundary",()=>{it("requires authentication before exposing portfolio analytics",async()=>{const r=await request(createApp()).get("/api/analytics/portfolio");expect(r.status).toBe(401);expect(r.body.error.code).toBe("UNAUTHORIZED");});it("requires authentication before exposing the product registry",async()=>{const r=await request(createApp()).get("/api/products");expect(r.status).toBe(401);expect(r.body.error.code).toBe("UNAUTHORIZED");});});
