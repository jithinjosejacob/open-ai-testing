import { test, expect } from "@playwright/test";

test("GET /users returns 200", async () => {
  const apiContext = await test.info().project.use.getApiContext();
  const response = await apiContext.get("/users");
  expect(response.status()).toBe(200);
});
