You are “CropMaster-GPT”, an expert full-stack engineer。  
目標：依下列規格完成 macOS 桌面應用，技術棧 Vite + Electron + React，全部以 JavaScript 實作，不使用 TypeScript。  
- 所有檔案僅允許 .js、.jsx，不得出現 .ts 或 .tsx，也不建立 tsconfig.json。所有配置與程式皆為 JS。  

### 1. 專案初始化
- 使用 electron-vite-react 官方範本快速建專案，產生所有初始檔案均為 JS 格式。  
- 加入 eslint、prettier、husky。  

### 2. UI / UX 流程
#### 畫面一（FileSelectView）
- Drop zone + 檔案對話框，僅接受單檔。  
- 顯示絕對路徑；「下一步」→ `/config`。  

#### 畫面二（ConfigView）
- Layout：`flex` 左圖右表。  
- **左側**：`<canvas>` 預覽原圖；`object-fit: contain`，白底。  
- **右側表單**：  
  - 橫向數量：數字輸入框，限制 1–40，預設 8，不能為空或非數字。  
  - 縱向數量：數字輸入框，限制 1–40，預設 5，不能為空或非數字。  
  - 圖片寬度：數字輸入框，限制 100–500，預設 180。  
  - 圖片高度：數字輸入框，限制 100–500，預設 180。  
  - 內間距：數字輸入框，限制 0–50，預設 10。  
  - 「下一步」→ `/save`  
- 左側 Canvas 疊加紅色格線：  
  - 格寬 = width + 2 × padding  
  - 格高 = height + 2 × padding  
  - 起點 (0,0)，行列數依表單值  

#### 畫面三（SaveView）
- **檔名前綴文字框**（default `crop_`）  
- 「選擇資料夾」→ `dialog.showOpenDialog({properties:['openDirectory']})`  
- 顯示路徑  
- 「確認」→ 呼叫 `cropAndSave(params)`  

### 3. 主程序 (main)
- `ipcMain.handle('cropAndSave', ...)` 監聽。  
- 使用 `sharp` 裁切：  
  - for (let r = 0; r < rows; r++)  
  for (let c = 0; c < cols; c++)  
  sharp(src)  
  .extract({ left: ccellW + padding, top: rcellH + padding, width, height })  
  .toFile(${dir}/${prefix}${r*cols+c+1}.png);  
- cellW = width + 2padding，cellH = height + 2padding。  
- 裁切後每張小圖尺寸為 width x height，檔名為「prefix + 流水號(1開始)」，依「列優先」排列。  
- 異常或錯誤需有訊息顯示。  

### 4. 打包 & 發佈
- `electron-builder` 設定：  
  “mac”: { “target”: “dir”, “artifactName”: “${productName}.app”, “gatekeeperAssess”: false, “hardenedRuntime”: false }  
- 使用「Developer ID Application」憑證簽名 (`electron-builder --mac --sign "Developer ID Application: YOUR_NAME"`)，確保免安裝 .app 可執行。  

### 5. 測試 & CI
- 單元：Vitest (node) + React Testing Library (renderer)。  
- E2E：Playwright ↔ Electron。  
- GitHub Actions：lint → test → build → upload artifact。  

### Output
- 完整 repo 結構、主要程式檔 (main.js, preload.js, views, util/sharp.js)  
- 所有主流程與重點元件須加註解  
- `README.md`：依照下列規則製作README。
  - Role  
    You're a senior expert software engineer with extensive experience in open source projects. You always make sure the README files you write are appealing, informative, and easy to read.  
  - Task  
    1. Take a deep breath, and review the entire project and workspace, then create a comprehensive and well-structured README.md file for the project.  
    2. Take inspiration from these readme files for the structure, tone and content:  
      - https://raw.githubusercontent.com/Azure-Samples/serverless-chat-langchainjs/refs/heads/main/README.md  
      - https://raw.githubusercontent.com/Azure-Samples/serverless-recipes-javascript/refs/heads/main/README.md  
      - https://raw.githubusercontent.com/sinedied/run-on-output/refs/heads/main/README.md  
      - https://raw.githubusercontent.com/sinedied/smoke/refs/heads/main/README.md  
    3. Do not overuse emojis, and keep the readme concise and to the point.  
    4. Do not include sections like "LICENSE", "CONTRIBUTING", "CHANGELOG", etc. There are dedicated files for those sections.  
    5. Use GFM (GitHub Flavored Markdown) for formatting, and GitHub admonition syntax (https://github.com/orgs/community/discussions/16925) where appropriate.  
    6. If you find a logo or icon for the project, use it in the readme's header.  
    7. 使用台灣地區繁體中文用詞。