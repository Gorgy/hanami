import { defineConfig, devices } from "@playwright/test";

const host = "127.0.0.1";
const port = 3100;
const baseURL = `http://${host}:${port}`;

export default defineConfig({
  testDir: "./tests/e2e",
  outputDir: "./tests/e2e/test-results",
  reporter: [
    ["list"],
    ["html", { open: "never", outputFolder: "tests/e2e/playwright-report" }],
  ],
  workers: 2,
  forbidOnly: Boolean(process.env.CI),
  use: {
    ...devices["Desktop Chrome"],
    baseURL,
    locale: "ru-RU",
    viewport: { width: 1440, height: 900 },
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  webServer: {
    command: `npm run dev -- --hostname ${host} --port ${port}`,
    url: baseURL,
    reuseExistingServer: false,
    timeout: 120_000,
    env: {
      NEXT_TELEMETRY_DISABLED: "1",
      NEXT_PUBLIC_STATIC_EXPORT: "false",
      NEXT_PUBLIC_BASE_PATH: "",
      NEXT_PUBLIC_CONTACT_API_URL: "",
      CONTACT_GMAIL_USER: "",
      CONTACT_GMAIL_APP_PASSWORD: "",
      CONTACT_SMTP_URL: "",
      CONTACT_FROM_EMAIL: "",
    },
  },
});
