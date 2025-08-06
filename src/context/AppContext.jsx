import React, { createContext, useState } from 'react';

/**
 * AppContext 提供跨畫面共用的狀態：
 * - 檔案路徑
 * - 配置設定（行列數、尺寸、間距）
 * - 儲存資料夾與檔名預設字首
 */
export const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [filePath, setFilePath] = useState('');
  const [config, setConfig] = useState({
    rows: 5,
    cols: 8,
    width: 180,
    height: 180,
    padding: 10
  });
  const [destDir, setDestDir] = useState('');
  const [prefix, setPrefix] = useState('crop_');
  return (
    <AppContext.Provider
      value={{ filePath, setFilePath, config, setConfig, destDir, setDestDir, prefix, setPrefix }}
    >
      {children}
    </AppContext.Provider>
  );
};