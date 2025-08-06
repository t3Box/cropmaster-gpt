const { contextBridge, ipcRenderer } = require('electron');

/**
 * Preload 檔案負責建立安全的 API，將主進程的功能暴露給 renderer。
 * 透過 contextBridge.exposeInMainWorld 提供有限的 IPC 呼叫，避免不安全的 nodeIntegration。 
 */
contextBridge.exposeInMainWorld('api', {
  /**
   * 開啟資料夾選擇對話框。
   * @returns {Promise<string|null>} 回傳所選擇的資料夾路徑，或使用者取消時回傳 null
   */
  selectDirectory: () => ipcRenderer.invoke('selectDirectory'),
  /**
   * 觸發裁切並儲存圖片。
   * @param {Object} params - 包含檔案來源與裁切設定的物件
   * @returns {Promise<{success:boolean,message?:string}>} 執行結果
   */
  cropAndSave: (params) => ipcRenderer.invoke('cropAndSave', params)
});