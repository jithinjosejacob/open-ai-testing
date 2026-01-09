import { test, expect } from "@playwright/test";

test("GET /users returns 200", async ({ playwright }) => {
  const request = await playwright.request.newContext();
  const response = await request.get("/users");
  expect(response.status()).toBe(200);
});
