const sharp = require('sharp');
const path = require('node:path');
const fs = require('node:fs/promises');

/**
 * 利用 sharp 將大圖裁切成多張小圖並儲存。
 * @param {Object} params - 裁切參數
 * @param {string} params.src - 原始圖片路徑
 * @param {string} params.destDir - 儲存目錄
 * @param {string} params.prefix - 檔名前綴
 * @param {number} params.rows - 列數
 * @param {number} params.cols - 行數
 * @param {number} params.width - 每張小圖寬度
 * @param {number} params.height - 每張小圖高度
 * @param {number} params.padding - 每格內間距
 */
async function cropAndSave(params) {
  const { src, destDir, prefix, rows, cols, width, height, padding } = params;
  // 確認輸入參數
  if (!src) throw new Error('圖片來源未提供');
  if (!destDir) throw new Error('儲存資料夾未提供');
  // 建立輸出資料夾
  await fs.mkdir(destDir, { recursive: true });
  const image = sharp(src);
  const cellW = width + padding * 2;
  const cellH = height + padding * 2;
  // 逐列逐行裁切
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const left = c * cellW + padding;
      const top = r * cellH + padding;
      const index = r * cols + c + 1;
      const fileName = `${prefix}${index}.png`;
      const outPath = path.join(destDir, fileName);
      await image
        .clone()
        .extract({ left, top, width, height })
        .toFile(outPath);
    }
  }
}

module.exports = { cropAndSave };