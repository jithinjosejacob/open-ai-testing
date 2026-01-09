import { test, expect } from "@playwright/test";

test("GET /users/{userId} returns 200", async () => {
  const apiContext = await test.info().project.use.getApiContext();
  const userId = "1";
  const response = await apiContext.get(`/users/${userId}`);
  expect(response.status()).toBe(200);
});
