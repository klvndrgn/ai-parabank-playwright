import { defineConfig, devices } from "@playwright/test";
import dotenv from "dotenv";
import path from "path";

// Load environment variables from .env file
dotenv.config({ path: path.resolve(__dirname, ".env") });

/**
 * ParaBank AI QA Automation Framework
 * Playwright Configuration
 *
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: "./tests",
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : 1,

  /* Reporters */
  reporter: [["list"], ["html", { open: "never" }]],

  /* Shared settings for all projects */
  use: {
    headless: process.env.CI ? true : false,
    baseURL: process.env.BASE_URL,
    screenshot: "only-on-failure",
    video: "retain-on-failure",
    trace: "retain-on-failure",
    actionTimeout: 10_000,
    navigationTimeout: 30_000,
  },

  /* Global timeout per test */
  timeout: 30_000,

  /* Expect timeout */
  expect: {
    timeout: 10_000,
  },

  /* Browser projects */
  projects: [
    // Runs first for authenticated modules and saves the session to file.
    {
      name: "setup",
      testMatch: "**/fixtures/auth.setup.ts",
    },

    // Auth module tests login and registration UI directly, without session reuse.
    {
      name: "auth",
      testMatch: "**/auth/**/*.spec.ts",
      use: { ...devices["Desktop Chrome"] },
    },

    // Authenticated banking modules reuse the saved session.
    {
      name: "accounts",
      testMatch: "**/accounts/**/*.spec.ts",
      use: {
        ...devices["Desktop Chrome"],
        storageState: "playwright/.auth/user.json",
      },
      dependencies: ["setup"],
    },
    {
      name: "transactions",
      testMatch: "**/transactions/**/*.spec.ts",
      use: {
        ...devices["Desktop Chrome"],
        storageState: "playwright/.auth/user.json",
      },
      dependencies: ["setup"],
    },
    {
      name: "loans",
      testMatch: "**/loans/**/*.spec.ts",
      use: {
        ...devices["Desktop Chrome"],
        storageState: "playwright/.auth/user.json",
      },
      dependencies: ["setup"],
    },
  ],

  /* Output directory for test artifacts */
  outputDir: "test-results",
});
