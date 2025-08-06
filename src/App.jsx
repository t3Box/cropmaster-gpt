import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import FileSelectView from './views/FileSelectView.jsx';
import ConfigView from './views/ConfigView.jsx';
import SaveView from './views/SaveView.jsx';

/**
 * App 元件負責設定路由。
 * 當前端載入根路徑時導向 /select。
 */
const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/select" replace />} />
      <Route path="/select" element={<FileSelectView />} />
      <Route path="/config" element={<ConfigView />} />
      <Route path="/save" element={<SaveView />} />
      {/* 找不到路徑時顯示檔案選擇畫面 */}
      <Route path="*" element={<Navigate to="/select" replace />} />
    </Routes>
  );
};
export default App;