const { defineConfig } = require('vite');
const react = require('@vitejs/plugin-react');
const { resolve } = require('path');

// 單獨的 Vite 組態，讓我們可以在純 Web 環境下開發與測試 React 前端。
module.exports = defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src/renderer')
    }
  }
});