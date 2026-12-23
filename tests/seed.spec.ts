import { test, expect } from '@playwright/test';

test.use({
  baseURL: 'https://practice-react.sdetunicorns.com',
  storageState: { cookies: [], origins: [] },
});

test.describe('Test group', () => {
  test('seed', async ({ page }) => {
    await page.goto('/');
  });
});
