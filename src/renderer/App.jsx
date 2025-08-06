import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import FileSelectView from './views/FileSelectView.jsx';
import ConfigView from './views/ConfigView.jsx';
import SaveView from './views/SaveView.jsx';

/**
 * App 元件，定義前端路由。
 */
const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/select" replace />} />
      <Route path="/select" element={<FileSelectView />} />
      <Route path="/config" element={<ConfigView />} />
      <Route path="/save" element={<SaveView />} />
      <Route path="*" element={<Navigate to="/select" replace />} />
    </Routes>
  );
};

export default App;