import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext.jsx';

/**
 * FileSelectView 提供拖放與檔案對話框選擇圖片。
 * 選取後將絕對路徑儲存在 AppContext，並允許使用者前往下一步設定。
 */
const FileSelectView = () => {
  const { filePath, setFilePath } = useContext(AppContext);
  const [dragActive, setDragActive] = useState(false);
  const navigate = useNavigate();

  /**
   * 處理檔案物件，僅接受第一個檔案。
   * @param {File} file
   */
  const handleFile = (file) => {
    if (!file) return;
    // 在 Electron 環境下，File 物件帶有 path 屬性，直接用於裁切
    const path = file.path || file.webkitRelativePath || file.name;
    setFilePath(path);
  };

  const handleChange = (e) => {
    const file = e.target.files[0];
    handleFile(file);
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const nextDisabled = !filePath;

  return (
    <div
      style={{
        padding: '2rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
      }}
    >
      <h1 style={{ marginBottom: '1rem' }}>選擇圖片檔案</h1>
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        style={{
          border: '2px dashed #888',
          borderRadius: '8px',
          width: '80%',
          height: '200px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: dragActive ? '#f0f0f0' : '#fafafa',
          marginBottom: '1rem',
          color: '#666'
        }}
      >
        <p>{filePath ? '已選擇檔案' : '拖曳檔案至此處或點擊下方按鈕選取'}</p>
        <input
          type="file"
          style={{ display: 'none' }}
          id="fileInput"
          onChange={handleChange}
          accept="image/*"
        />
      </div>
      <button
        onClick={() => document.getElementById('fileInput').click()}
        style={{ marginBottom: '1rem' }}
      >
        選擇檔案
      </button>
      {filePath && <p style={{ marginBottom: '1rem' }}>路徑：{filePath}</p>}
      <button
        disabled={nextDisabled}
        onClick={() => navigate('/config')}
        style={{ opacity: nextDisabled ? 0.5 : 1 }}
      >
        下一步
      </button>
    </div>
  );
};

export default FileSelectView;