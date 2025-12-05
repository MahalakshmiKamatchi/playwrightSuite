import { Page, Locator } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  readonly welcomeMessage: Locator;
  readonly patientsCard: Locator;
  readonly appointmentsCard: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.welcomeMessage = page.locator('.welcome-message');
    this.patientsCard = page.locator('[data-testid="patients-card"]');
    this.appointmentsCard = page.locator('[data-testid="appointments-card"]');
    this.logoutButton = page.locator('[data-testid="logout"]');
  }

  async waitForDashboardLoad() {
    await this.welcomeMessage.waitFor({ state: 'visible' });
  }

  async navigateToPatients() {
    await this.patientsCard.click();
  }

  async navigateToAppointments() {
    await this.appointmentsCard.click();
  }

  async logout() {
    await this.logoutButton.click();
  }

  async getWelcomeMessage(): Promise<string> {
    return await this.welcomeMessage.textContent() || '';
  }
}