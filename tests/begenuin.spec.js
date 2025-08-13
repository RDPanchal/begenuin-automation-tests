// tests/begenuin.spec.js
const { test, expect } = require('@playwright/test');
const selectors = require('../utils/selectors');

const BASE_URL = 'https://begenuin.com/home';

test.describe('BeGenuin Web Tests', () => {
  
  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL);
  });

  test('Check Get App button is visible and clickable', async ({ page, context }) => {
    const getAppBtn = page.locator(selectors.getAppButton);
    await expect(getAppBtn).toBeVisible();
    await getAppBtn.click();

    // Click the actual Play Store link inside the dialog
    const playStoreLink = page.locator('a[href*="play.google.com"]');
    await expect(playStoreLink).toBeVisible();

    const [newPage] = await Promise.all([
      context.waitForEvent('page'),
      playStoreLink.click()
    ]);

    await newPage.waitForLoadState();
    await expect(newPage).toHaveURL(/play\.google\.com/);
  });

//   test('Check Login button is visible and clickable', async ({ page }) => {
//     const loginBtn = page.locator(selectors.loginButton);
//     await expect(loginBtn).toBeVisible();
//     await loginBtn.click();

//     // Wait for username/email field to appear
//     const usernameOrEmailField = page.locator('input[name="rk46_psnchak"], input[type="rkpanchal500@gmail.com"]');
//     await usernameOrEmailField.waitFor({ state: 'visible', timeout: 10000 });

//     await expect(usernameOrEmailField).toBeVisible();
//   });

test('Check Login button is visible and clickable', async ({ page }) => {
  const loginBtn = page.locator(selectors.loginButton);
  await expect(loginBtn).toBeVisible();
  await loginBtn.click();

  // Wait for the email input field in the sign-in dialog
  const emailField = page.getByRole('textbox', { name: /enter email/i });
  await expect(emailField).toBeVisible();
});


  test('Check Become a Creator badge is visible', async ({ page }) => {
    const badge = page.locator(selectors.becomeCreatorBadge);
    await expect(badge).toBeVisible();
  });

  test('Navigation tabs load correctly', async ({ page }) => {
    for (const tabSelector of selectors.navigationTabs) {
      await page.click(tabSelector);
      await page.waitForLoadState('networkidle');
      await expect(page).toHaveURL(/begenuin\.com/);
    }
  });

});
