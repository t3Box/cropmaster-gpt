const { contextBridge, ipcRenderer } = require('electron');

/**
 * Preload 腳本，透過 contextBridge 暴露安全的 API 給 renderer 使用。
 */
contextBridge.exposeInMainWorld('api', {
  selectDirectory: () => ipcRenderer.invoke('selectDirectory'),
  cropAndSave: (params) => ipcRenderer.invoke('cropAndSave', params)
});