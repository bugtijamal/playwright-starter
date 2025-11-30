import { defineConfig, devices } from '@playwright/test';
import config from './config/playwright-config';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
const width = Number(process.env.W) || 1920;
const height = Number(process.env.H) || 1080;
const maximized = process.env.MAX==='true'

export default defineConfig({
  timeout: config.timeout.testTimeout,
  // Expect timeout
  expect: {
    timeout: config.timeout.expectTimeout,
  },
  testDir: './features',
  /* Run tests in files in parallel */
  fullyParallel: false,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : 1,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
 // reporter: 'html',
    // Reporter configuration
  reporter: [
    // Console output
    //['list'],
    
    // HTML report
   // ['html', { outputFolder: 'playwright-report', open: 'never' }],
    
    // JUnit for Azure DevOps / Jira
    ['junit', { outputFile: 'test-results/junit-report.xml' }],
  ],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    // Base URL from config
    baseURL: config.env?.url,
    // Action timeout (click, fill, etc.)
    actionTimeout: config.timeout.actionTimeout,
    
    // Navigation timeout (goto, reload, etc.)
    navigationTimeout: config.timeout.navigationTimeout,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      
      use: {
    ...devices['Desktop Chrome'],
    viewport: maximized ? null : { width, height },
    launchOptions: {
      args: maximized ? ['--start-maximized'] : [],
    },
  },
    },
      // Maximized
    {
      name: 'maximized',
      use: {
        ...devices['Desktop Chrome'],
        viewport: null,
        launchOptions: {
          args: ['--start-maximized'],
        },
      },
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
