import React, { useContext, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext.jsx';

/**
 * ConfigView 顯示圖片預覽並讓使用者調整切割格數與尺寸。
 * 左側為預覽畫布，右側為數值輸入表單。
 */
const ConfigView = () => {
  const { filePath, config, setConfig } = useContext(AppContext);
  const canvasRef = useRef(null);
  const navigate = useNavigate();

  // 載入與繪製圖片及格線
  useEffect(() => {
    if (!filePath) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const img = new Image();
    // 將本地檔案轉成檔案協定路徑，避免跨域問題
    const prefix = filePath.startsWith('file://') ? '' : 'file://';
    img.src = `${prefix}${filePath}`;
    img.onload = () => draw(img, ctx);

    function draw(image, context) {
      // 自適應畫布尺寸
      const cw = canvas.clientWidth;
      const ch = canvas.clientHeight;
      canvas.width = cw;
      canvas.height = ch;
      // 填滿背景
      context.fillStyle = '#ffffff';
      context.fillRect(0, 0, cw, ch);
      // 計算縮放比例以符合 object-fit: contain
      const scale = Math.min(cw / image.width, ch / image.height);
      const imgW = image.width * scale;
      const imgH = image.height * scale;
      const dx = (cw - imgW) / 2;
      const dy = (ch - imgH) / 2;
      context.drawImage(image, dx, dy, imgW, imgH);
      // 計算格寬與格高 (包含 padding)
      const cellW = (config.width + 2 * config.padding) * scale;
      const cellH = (config.height + 2 * config.padding) * scale;
      // 畫紅色格線
      context.strokeStyle = 'rgba(255,0,0,0.7)';
      context.lineWidth = 1;
      // 列線
      for (let r = 0; r <= config.rows; r++) {
        const y = dy + r * cellH;
        context.beginPath();
        context.moveTo(dx, y);
        context.lineTo(dx + config.cols * cellW, y);
        context.stroke();
      }
      // 行線
      for (let c = 0; c <= config.cols; c++) {
        const x = dx + c * cellW;
        context.beginPath();
        context.moveTo(x, dy);
        context.lineTo(x, dy + config.rows * cellH);
        context.stroke();
      }
    }
    // 重新繪製當設定變更時
    return () => {
      // 清除畫布
      ctx && ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
  }, [filePath, config]);

  // 更新設定值並強制在限定範圍內
  const handleChange = (key, min, max) => (e) => {
    let value = parseInt(e.target.value, 10);
    if (isNaN(value)) value = min;
    value = Math.min(Math.max(value, min), max);
    setConfig({ ...config, [key]: value });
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
    <div style={{ display: 'flex', padding: '1rem', height: '100%' }}>
      <div
        style={{
          flex: 1,
          marginRight: '1rem',
          background: '#ffffff',
          border: '1px solid #ccc',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}
      >
        <canvas ref={canvasRef} style={{ width: '100%', height: '100%' }} />
      </div>
      <div style={{ width: '320px' }}>
        <div style={{ marginBottom: '0.5rem' }}>
          <label style={{ display: 'block' }}>橫向數量：</label>
          <input
            type="number"
            value={config.cols}
            min={1}
            max={40}
            onChange={handleChange('cols', 1, 40)}
          />
        </div>
        <div style={{ marginBottom: '0.5rem' }}>
          <label style={{ display: 'block' }}>縱向數量：</label>
          <input
            type="number"
            value={config.rows}
            min={1}
            max={40}
            onChange={handleChange('rows', 1, 40)}
          />
        </div>
        <div style={{ marginBottom: '0.5rem' }}>
          <label style={{ display: 'block' }}>圖片寬度：</label>
          <input
            type="number"
            value={config.width}
            min={100}
            max={500}
            onChange={handleChange('width', 100, 500)}
          />
        </div>
        <div style={{ marginBottom: '0.5rem' }}>
          <label style={{ display: 'block' }}>圖片高度：</label>
          <input
            type="number"
            value={config.height}
            min={100}
            max={500}
            onChange={handleChange('height', 100, 500)}
          />
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block' }}>內間距：</label>
          <input
            type="number"
            value={config.padding}
            min={0}
            max={50}
            onChange={handleChange('padding', 0, 50)}
          />
        </div>
        <button onClick={() => navigate('/save')}>下一步</button>
      </div>
    </div>
  );
};

export default ConfigView;