import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/LoginPage';
import { DashboardPage } from '../../src/pages/DashboardPage';
import { TestUsers } from '../../src/data/testData';

test.describe('Healthcare Login Tests', () => {
  let loginPage: LoginPage;
  let dashboardPage: DashboardPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);
  });

  test('should login successfully with valid admin credentials', async ({ page }) => {
    await loginPage.navigate();
    await loginPage.login(TestUsers.admin.email, TestUsers.admin.password);
    
    await dashboardPage.waitForDashboardLoad();
    const welcomeMessage = await dashboardPage.getWelcomeMessage();
    expect(welcomeMessage).toContain('Welcome');
  });

  test('should show error message with invalid credentials', async ({ page }) => {
    await loginPage.navigate();
    await loginPage.login('invalid@email.com', 'wrongpassword');
    
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toContain('Invalid');
  });

  test('should logout successfully', async ({ page }) => {
    await loginPage.navigate();
    await loginPage.login(TestUsers.admin.email, TestUsers.admin.password);
    await dashboardPage.waitForDashboardLoad();
    
    await dashboardPage.logout();
    expect(page.url()).toContain('login');
  });
});