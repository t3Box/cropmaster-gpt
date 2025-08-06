const { _electron: electron } = require('playwright');
const { test, expect } = require('@playwright/test');

/**
 * E2E 測試：啟動 Electron 應用並檢查標題。
 * 這只是展示示範，實際 CI 可能需要更多互動測試。
 */
test('launches application and shows window', async () => {
  const app = await electron.launch({ args: ['.'] });
  const window = await app.firstWindow();
  const title = await window.title();
  expect(title).toMatch(/CropMaster/);
  await app.close();
});