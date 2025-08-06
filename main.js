const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('node:path');
const { cropAndSave } = require('./util/sharp');

/**
 * 主進程檔案。
 * 建立 Electron 視窗並監聽 IPC 事件。
 */

// 判斷是否處於開發模式
const isDev = process.env.NODE_ENV === 'development';

/**
 * 建立並設定應用視窗。
 */
function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true
    }
  });
  if (isDev) {
    // 開發模式下由 electron-vite 設定 DEV_SERVER_URL
    win.loadURL(process.env['DEV_SERVER_URL']);
    win.webContents.openDevTools();
  } else {
    // 生產模式則讀取 build 出來的 HTML
    win.loadFile(path.join(__dirname, 'dist', 'index.html'));
  }
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  // macOS 常駐應用於所有視窗關閉時仍不退出
  if (process.platform !== 'darwin') app.quit();
});

/**
 * IPC handler：讓 renderer 進程可以開啟資料夾選擇對話框。
 */
ipcMain.handle('selectDirectory', async () => {
  const { canceled, filePaths } = await dialog.showOpenDialog({
    properties: ['openDirectory']
  });
  if (canceled) return null;
  return filePaths[0];
});

/**
 * IPC handler：處理裁切並儲存圖片。
 * @param {Object} _ - event 物件，未使用
 * @param {Object} params - 裁切參數，來源於 renderer
 */
ipcMain.handle('cropAndSave', async (_, params) => {
  try {
    await cropAndSave(params);
    return { success: true };
  } catch (err) {
    return { success: false, message: err.message || String(err) };
  }
});