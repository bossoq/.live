import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: 'e2e',
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: 'http://localhost:4173',
    trace: 'off',
    // Optional override for environments with a preinstalled Chromium.
    launchOptions: { executablePath: process.env.PW_CHROMIUM_PATH || undefined }
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: 'yarn build && yarn preview --port 4173 --strictPort',
    port: 4173,
    reuseExistingServer: !process.env.CI
  }
})
