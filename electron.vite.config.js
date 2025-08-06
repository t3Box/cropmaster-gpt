const { defineConfig } = require('electron-vite');
const { resolve } = require('path');
const react = require('@vitejs/plugin-react');

/**
 * 電子應用的組態檔。
 * 我們使用 electron-vite 來將主進程、preload 以及渲染程式分別打包。
 * 此檔案完全以 JavaScript 撰寫，符合本專案不使用 TypeScript 的要求。
 */
module.exports = defineConfig({
  // 主進程設定：使用預設的 entry (src/main/index.js)，僅調整輸出位置與 sourcemap
  main: {
    vite: {
      build: {
        sourcemap: true,
        outDir: 'dist-electron'
      }
    }
  },
  // preload 設定：採用預設 src/preload/index.js
  preload: {
    vite: {
      build: {
        sourcemap: true
      }
    }
  },
  renderer: {
    // 將 React 插件加入 Vite 設定
    viteConfig: {
      plugins: [react()],
      resolve: {
        alias: {
          '@': resolve(__dirname, 'src/renderer')
        }
      }
    }
  }
});