import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext.jsx';

/**
 * SaveView 提供檔名與儲存資料夾設定，並觸發主進程裁切邏輯。
 */
const SaveView = () => {
  const { filePath, config, destDir, setDestDir, prefix, setPrefix } = useContext(AppContext);
  const [status, setStatus] = useState('');
  const navigate = useNavigate();

  // 開啟資料夾對話框
  const chooseDir = async () => {
    const dir = await window.api.selectDirectory();
    if (dir) setDestDir(dir);
  };

  // 執行裁切
  const handleConfirm = async () => {
    setStatus('處理中...');
    const params = {
      src: filePath,
      destDir,
      prefix,
      rows: config.rows,
      cols: config.cols,
      width: config.width,
      height: config.height,
      padding: config.padding
    };
    const result = await window.api.cropAndSave(params);
    if (result.success) {
      setStatus('完成！');
    } else {
      setStatus(`錯誤：${result.message}`);
    }
  };

  if (!filePath) {
    return (
      <div style={{ padding: '2rem' }}>
        <p>未選擇檔案，請先回到上一步。</p>
        <button onClick={() => navigate('/select')}>回到檔案選擇</button>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem' }}>
      <h2 style={{ marginBottom: '1rem' }}>儲存設定</h2>
      <div style={{ marginBottom: '0.5rem' }}>
        <label style={{ marginRight: '0.5rem' }}>檔名前綴：</label>
        <input type="text" value={prefix} onChange={(e) => setPrefix(e.target.value)} />
      </div>
      <div style={{ marginBottom: '0.5rem' }}>
        <button onClick={chooseDir}>選擇資料夾</button>
        {destDir && <span style={{ marginLeft: '0.5rem' }}>儲存位置：{destDir}</span>}
      </div>
      <button
        disabled={!destDir || !prefix}
        onClick={handleConfirm}
        style={{ opacity: !destDir || !prefix ? 0.5 : 1 }}
      >
        確認
      </button>
      {status && <p style={{ marginTop: '1rem' }}>{status}</p>}
    </div>
  );
};

export default SaveView;