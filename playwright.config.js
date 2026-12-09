// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  reporter: 'html',
  // reporter:[
  //   ['line'], ['list'],['html'],['json', { outputFile: 'junittest-results.json' }],
  //   ['junit', { outputFile: 'jsontest-results.xml' }]
  // ],
  // reporter: [
  //       ['allure-playwright', {}]
  //   ],
  // reporter: [
  //   ['./tests/reporting/custom-reporter.js']
  // ],
  timeout: 40000,
  expect: {
    timeout: 60000
  },
  use: {
    headless: false,
    viewport: {
      width: 500,
      height: 500
    },
    // actionTimeout: 10000,
    // navigationTimeout: 15000,
    //globalTimeout: 60000,
    video: 'retain-on-failure',
    trace: 'retain-on-failure'
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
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
  ],
});

