import { describe, it, expect } from 'vitest';
import fs from 'fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { cropAndSave } from '../../util/sharp.js';

/**
 * 單元測試：測試 util/sharp.js 的裁切功能。
 * 利用 sharp 動態產生一張白色圖片，再切割為多張小圖，最後檢查輸出檔數量是否正確。
 */
describe('cropAndSave', () => {
  it('should crop image into multiple parts', async () => {
    const tmpDir = path.join(__dirname, 'tmp');
    await fs.mkdir(tmpDir, { recursive: true });
    const src = path.join(tmpDir, 'input.png');
    // 產生 200x200 白色圖片
    await sharp({
      create: {
        width: 200,
        height: 200,
        channels: 3,
        background: { r: 255, g: 255, b: 255 }
      }
    })
      .png()
      .toFile(src);
    // 切割成 2x2，單張尺寸 50x50
    await cropAndSave({
      src,
      destDir: tmpDir,
      prefix: 'part_',
      rows: 2,
      cols: 2,
      width: 50,
      height: 50,
      padding: 0
    });
    const files = await fs.readdir(tmpDir);
    const outputCount = files.filter((f) => f.startsWith('part_')).length;
    expect(outputCount).toBe(4);
    // 清理暫存資料
    await fs.rm(tmpDir, { recursive: true, force: true });
  });
});