const { defineConfig } = require('@playwright/test');
module.exports = defineConfig({
  testDir: './tests',
  testMatch: '**/*.smoke.spec.cjs',
  workers: 2,
  timeout: 30_000,
  expect: { timeout: 10_000 },
  use: { browserName: 'chromium', locale: 'en-US', ...(process.env.SMOKE_CHROME === '1' ? { channel: 'chrome' } : {}) },
});
