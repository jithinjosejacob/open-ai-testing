import { test, expect } from '@playwright/test';
import { getUsers } from './requests.template';
import { assertUser } from './assertions.template';

test.describe('GET /users', () => {
  test('returns a list of users', async ({ request }) => {
    // implement sample api call using request fixture from Playwright

    const response =   await request.post('/signin', {
        data: {
        username: 'user',
        password: 'password'
        }
    });
    // pdf conversion
    const token = (await response.json()).token;
    expect(response.status()).toBe(200);
    const body = await response.json();
    assertUser(body);
  });
});
