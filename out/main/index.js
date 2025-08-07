"use strict";
const { app, BrowserWindow, ipcMain, dialog } = require("electron");
const path = require("node:path");
const { cropAndSave } = require("../../util/sharp");
const isDev = process.env.NODE_ENV === "development";
function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, "../preload/index.js"),
      nodeIntegration: false,
      contextIsolation: true
    }
  });
  if (isDev) {
    const devUrl = process.env["DEV_SERVER_URL"] || process.env["ELECTRON_RENDERER_URL"] || "http://localhost:5173";
    win.loadURL(devUrl);
    win.webContents.openDevTools();
  } else {
    win.loadFile(path.join(__dirname, "../renderer/index.html"));
  }
}
app.whenReady().then(() => {
  createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0)
      createWindow();
  });
});
app.on("window-all-closed", () => {
  if (process.platform !== "darwin")
    app.quit();
});
ipcMain.handle("selectDirectory", async () => {
  const { canceled, filePaths } = await dialog.showOpenDialog({ properties: ["openDirectory"] });
  if (canceled)
    return null;
  return filePaths[0];
});
ipcMain.handle("cropAndSave", async (_, params) => {
  try {
    await cropAndSave(params);
    return { success: true };
  } catch (err) {
    return { success: false, message: err.message || String(err) };
  }
});
