"use strict";
const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("api", {
  selectDirectory: () => ipcRenderer.invoke("selectDirectory"),
  cropAndSave: (params) => ipcRenderer.invoke("cropAndSave", params)
});
