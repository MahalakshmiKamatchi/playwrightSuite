import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { LoginPage } from '../../src/pages/LoginPage';
import { TestUsers } from '../../src/data/testData';

test.describe('Accessibility Tests', () => {
  test('login page should be accessible', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('dashboard should be accessible after login', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login(TestUsers.admin.email, TestUsers.admin.password);

    await page.waitForSelector('[data-testid="patients-card"]');

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });
});