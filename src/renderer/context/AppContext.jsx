import React, { createContext, useState } from 'react';

export const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [filePath, setFilePath] = useState('');
  const [fileURL, setFileURL] = useState('');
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
      value={{
        filePath,
        setFilePath,
        fileURL,
        setFileURL,
        config,
        setConfig,
        destDir,
        setDestDir,
        prefix,
        setPrefix
      }}
    >
      {children}
    </AppContext.Provider>
  );
};