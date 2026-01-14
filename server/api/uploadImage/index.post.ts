import { uploadConfig } from '../../lib/config';
import { promises } from 'fs';
import { randomUUID } from 'crypto';
import { join } from 'path';


export default defineEventHandler(async (event) => {
  const files = await readMultipartFormData(event);
  if (!files || !files.length) {
    throw createError({ statusCode: 400, message: '未上传文件' });
  }

  const uploadResults = await Promise.all(files.map(async (file) => {
    // 定义图片 MIME 类型到后缀的映射（可根据需求扩展）
    const imageMimeToExt = {
      'image/jpeg': 'jpg',
      'image/png': 'png',
      'image/gif': 'gif',
      'image/webp': 'webp'
    };
    // 优先通过 MIME 类型获取后缀（如 image/jpeg → jpg）
    const mimeExt = file.type ? imageMimeToExt[file.type] : undefined;
    // 其次通过文件名获取扩展名（如 "photo.png" → "png"）
    const filenameExt = file.filename?.split('.').pop();
    // 最终后缀：MIME 类型优先，其次文件名扩展名，最后默认 jpg（图片类常用后缀）
    const ext = mimeExt || filenameExt || 'jpg';
    const newFilename = `${randomUUID()}.${ext}`;
    const savePath = join(uploadConfig.path, newFilename);

    await promises.mkdir(uploadConfig.path, { recursive: true });
    await promises.writeFile(savePath, file.data);

    return {
      originalName: file.filename,
      savedPath: newFilename,
      size: file.data.length
    };
  }));

  return { success: true, files: uploadResults };
});