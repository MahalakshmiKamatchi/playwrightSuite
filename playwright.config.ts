import { defineConfig, devices } from '@playwright/test';
import 'dotenv/config';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['html'],
    ['json', { outputFile: 'test-results/results.json' }],
    ['allure-playwright'],
    ['line']
  ],
  use: {
    baseURL: process.env.BASE_URL || 'https://demo-healthcare.com',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 10000,
    navigationTimeout: 30000,
  },
  globalSetup: require.resolve('./tests/setup/global.setup.ts'),
  projects: [
    {
      name: 'setup',
      testMatch: /.*\.setup\.ts/,
    },
    {
      name: 'chromium-ui',
      use: { ...devices['Desktop Chrome'] },
      dependencies: ['setup'],
      testMatch: /tests\/ui-tests\/.*\.spec\.ts/,
    },
    {
      name: 'api-tests',
      testMatch: /tests\/api-tests\/.*\.spec\.ts/,
      use: {
        baseURL: process.env.API_BASE_URL || 'https://api-demo-healthcare.com',
      },
    },
    {
      name: 'accessibility',
      use: { ...devices['Desktop Chrome'] },
      testMatch: /tests\/accessibility\/.*\.spec\.ts/,
    },
  ],
});