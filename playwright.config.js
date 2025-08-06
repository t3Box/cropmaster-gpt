// @ts-check
const { defineConfig } = require('@playwright/test');

/**
 * Playwright 設定檔，針對 Electron 測試使用。
 */
module.exports = defineConfig({
  testDir: './tests/e2e',
  timeout: 30000,
  use: {
    headless: true
  }
});