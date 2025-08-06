const { defineConfig } = require('electron-vite');
const { resolve } = require('path');
const react = require('@vitejs/plugin-react');

/**
 * 電子應用的組態檔。
 * 我們使用 electron-vite 來將主進程、preload 以及渲染程式分別打包。
 * 此檔案完全以 JavaScript 撰寫，符合本專案不使用 TypeScript 的要求。
 */
module.exports = defineConfig({
  main: {
    entry: 'main.js',
    vite: {
      build: {
        sourcemap: true,
        outDir: 'dist-electron'
      }
    }
  },
  preload: {
    // 指定 preload 的輸入，必須是絕對路徑
    input: {
      preload: resolve(__dirname, 'preload.js')
    },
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
          '@': resolve(__dirname, 'src')
        }
      }
    }
  }
});