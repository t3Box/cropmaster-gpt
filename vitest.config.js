const { defineConfig } = require('vitest/config');
const react = require('@vitejs/plugin-react');

/**
 * Vitest 組態，設定環境為 jsdom 以支援 React Testing Library。
 */
module.exports = defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './tests/setup.js'
  }
});