import { expect, test } from '@playwright/test';

test('redirects a signed-out user to the landing page', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/\/landing$/);
  await expect(page.locator('ion-button', { hasText: 'Sign In' })).toBeVisible();
});
