import { test, expect } from "@playwright/test";

test("GET /users/{userId} returns 200", async ({}) => {
  const apiContext = await getApiContext();
  const userId = "123";
  const response = await apiContext.get(`/users/${userId}`);
  expect(response.status()).toBe(200);
});
