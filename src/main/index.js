const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('node:path');
const { cropAndSave } = require('../../util/sharp');

/**
 * 主進程程式，負責建立視窗以及處理 IPC 事件。
 */

const isDev = process.env.NODE_ENV === 'development';

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, '../preload/index.js'),
      nodeIntegration: false,
      contextIsolation: true
    }
  });
  if (isDev) {
    win.loadURL(process.env['DEV_SERVER_URL']);
    win.webContents.openDevTools();
  } else {
    win.loadFile(path.join(__dirname, '../../dist/index.html'));
  }
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

// IPC: 選擇資料夾
ipcMain.handle('selectDirectory', async () => {
  const { canceled, filePaths } = await dialog.showOpenDialog({ properties: ['openDirectory'] });
  if (canceled) return null;
  return filePaths[0];
});

// IPC: 裁切並儲存
ipcMain.handle('cropAndSave', async (_, params) => {
  try {
    await cropAndSave(params);
    return { success: true };
  } catch (err) {
    return { success: false, message: err.message || String(err) };
  }
});