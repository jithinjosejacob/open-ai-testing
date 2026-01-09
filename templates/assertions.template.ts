import { expect } from '@playwright/test';

export function assertUser(body: any) {
  expect(body).toHaveProperty('id');
  expect(body).toHaveProperty('name');
}