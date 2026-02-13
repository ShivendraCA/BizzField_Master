const { test, expect } = require('@playwright/test');

test('Mobile view test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await expect(page.locator('#login-button')).toBeVisible();
});