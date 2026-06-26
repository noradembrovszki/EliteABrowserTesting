import { test, expect } from '@playwright/test';

test('EPAM example scenario: Services -> Explore Our Client Work', async ({ page }) => {
  await page.goto('https://www.epam.com/');

  // Accept cookies if the banner is shown.
  const acceptAllButton = page.getByRole('button', { name: 'Accept All' });
  if (await acceptAllButton.isVisible().catch(() => false)) {
    await acceptAllButton.click();
  }

  await page.getByRole('button', { name: 'Services' }).click();
  await page.getByRole('link', { name: 'Explore Our Client Work' }).click();

  await expect(page.getByRole('heading', { name: 'Client Work' })).toBeVisible();
});
