<!-- logo -->
<p align="center">
  <img src="{{file:file-F3z6wiUtsnrFsEEG9mDkr7}}" alt="CropMaster logo" width="120" />
</p>

# CropMaster

CropMaster 是一款專為 macOS 打造的圖像切割工具，採用 **Vite + Electron + React** 全 JS 技術棧實作。它可以將大型圖片依照使用者設定的行列數、大小及內間距，自動裁切成多張小圖檔，並批次輸出到指定資料夾。

## 功能特色

- 🎯 **單檔拖放或選取**：首畫面提供拖放區與檔案對話框，方便載入單張圖片。
- 🖼️ **即時預覽**：第二畫面以 `<canvas>` 預覽原圖，白底呈現，並以紅色格線疊加顯示切割區域。
- 📐 **客製尺寸**：右側表單可設定橫向/縱向切割數量、每張小圖的寬高與內間距，皆具合理範圍限制。
- 💾 **批次輸出**：輸出畫面可設定檔名前綴與儲存資料夾，按下確認後透過主進程使用 `sharp` 套件裁切並儲存。
- ✅ **完善測試 & CI**：整合 Vitest、React Testing Library、Playwright 與 GitHub Actions，確保程式品質與持續整合。

## 安裝與執行

### 前置條件

- 建議使用 **Node.js 20 以上版本**。
- 本專案針對 macOS 平台設計，打包時需具備 Developer ID 憑證以簽名。

### 安裝

```bash
git clone <repo>
cd cropmaster
npm install
```

### 開發模式

```bash
# 啟動 Electron 開發環境，會自動載入 Vite 提供的 dev server
npm run dev
```

### 打包與簽名

```bash
# 建立生產版 (編譯前端與主進程)
npm run build

# 產生 .app ，並進行 Developer ID 簽名
npm run pack -- --mac --sign "Developer ID Application: YOUR_NAME"

# 產生 .app ，僅本機執行不送審上架
npm run pack
```

> [!IMPORTANT]
> macOS 13 以後仍需設定 `gatekeeperAssess: false` 和 `hardenedRuntime: false` 才能免安裝執行，相關設定已在 `package.json` 的 `build.mac` 中配置。

## 使用指南

1. **選擇檔案**：開啟應用後，將圖片拖放到畫面或點擊「選擇檔案」按鈕，支援單檔。選取後會顯示圖片絕對路徑。
2. **設定切割參數**：按下下一步進入設定畫面。左側畫布以白底及紅色格線預覽切割效果；右側數字輸入框設定橫向與縱向切割數量（1–40）、每張小圖尺寸（100–500 px）及內間距（0–50 px）。
3. **輸出與儲存**：設定完成後再按下一步。輸出畫面可輸入檔名前綴（預設為 `crop_`），點擊「選擇資料夾」指定儲存位置，然後按下「確認」即可批次輸出。檔名格式為 `prefix + 流水號 (列優先)`，每張小圖尺寸固定。

## 專案結構

```
cropmaster/
├── src/main/index.js     # Electron 主進程，管理視窗與 IPC
├── src/preload/index.js  # 安全地暴露 API 給 renderer
├── electron.vite.config.js  # electron-vite 設定
├── vite.config.js        # 前端 Vite 設定
├── util/
│   └── sharp.js          # 封裝 sharp 裁切邏輯
├── src/renderer/
│   ├── index.html        # 前端 HTML 入口
│   ├── index.jsx         # React 入口
│   ├── App.jsx           # 路由定義
│   ├── context/
│   │   └── AppContext.jsx # 全域狀態管理
│   └── views/            # 三個畫面元件
│       ├── FileSelectView.jsx
│       ├── ConfigView.jsx
│       └── SaveView.jsx
├── tests/                # 單元、React 及 E2E 測試
│   ├── unit/
│   │   └── sharp.test.js
│   ├── react/
│   │   └── FileSelectView.test.jsx
│   └── e2e/
│       └── app.spec.js
└── .github/workflows/ci.yml   # GitHub Actions 工作流程
```

## 開發與測試

### Lint & 格式化

本專案安裝了 ESLint、Prettier 及 Husky，提交前會自動執行靜態檢查與單元測試：

```bash
npm run lint    # 執行 ESLint
npm run format  # 使用 Prettier 格式化程式碼
```

### 單元與 React 測試

使用 **Vitest** 搭配 **React Testing Library**：

```bash
npm test        # 執行所有單元與 React 測試
npm run test:ui # 以 UI 模式檢視測試結果
```

### E2E 測試

E2E 測試採用 **Playwright**。範例測試會啟動整個 Electron 應用並檢查視窗標題：

```bash
npm run test:e2e
```

## 持續整合 (CI)

GitHub Actions 工作流程會在 `push` 或 `pull_request` 時自動執行 lint、測試、打包並上傳產出。參考 `.github/workflows/ci.yml` 查看詳細步驟。

## 其他說明

> [!TIP]
> 如果在預覽畫面發現格線超出圖片，請調整列數或行數以符合原圖尺寸；裁切時會依照列優先順序命名檔案。

此 README 旨在提供簡明扼要的使用與開發說明，若欲了解更進一步的細節，建議直接閱讀程式碼並參考註解。