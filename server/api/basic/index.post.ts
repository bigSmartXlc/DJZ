import { ContentManager } from "../../lib/content";
import { isAdmin } from "../../lib/user";
import { readMultipartFormData } from "h3";
import { promises } from 'fs';
import { randomUUID } from 'crypto';
import { join } from 'path';
import { uploadConfig } from '../../lib/config';


export default defineEventHandler(async (event) => {
    if (!isAdmin(event.context.user)) {
        throw createError({ statusCode: 401, message: "您没有权限访问此资源" });
    }

    const formData = await readMultipartFormData(event);

    if (!formData || !formData.length) {
        throw createError({ statusCode: 400, message: '未上传文件' });
    }

    // 收集上传成功的文件信息
    const fileMap: Record<string, string> = {};

    // 提取并上传文件字段
    await Promise.all(
        formData
            .filter(field => field && field.data && field.filename)
            .map(async (field) => {
                const imageMimeToExt = {
                    'image/jpeg': 'jpg',
                    'image/png': 'png',
                    'image/gif': 'gif',
                    'image/webp': 'webp'
                };

                const mimeExt = field.type ? imageMimeToExt[field.type] : undefined;
                const filenameExt = field.filename?.split('.').pop();
                const ext = mimeExt || filenameExt || 'jpg';
                const newFilename = `${randomUUID()}.${ext}`;
                const savePath = join(uploadConfig.path, newFilename);

                await promises.mkdir(uploadConfig.path, { recursive: true });
                await promises.writeFile(savePath, field.data);

                // 存储到 map，key 是原始字段名，value 是上传后的 URL 路径
                fileMap[field.name] = `/uploads/${newFilename}`;

                return {
                    originalName: field.filename,
                    savedPath: newFilename,
                    size: field.data.length
                };
            })
    );
    // 替换原始表单数据中的 value 值为上传路径
    const uploadData: Record<string, string> = {};

    formData.forEach(field => {
        if ('name' in field) { // 判断是否是具有 name 属性的对象（如文件字段）
            if (fileMap[field.name]) {
                uploadData[field.name] = fileMap[field.name];
            } else if (field.data) {
                uploadData[field.name] = field.data.toString(); // 文本字段转字符串
            }
        } else {
            // 没有 name 的字段可能是纯值字段，可做特殊处理（根据业务需求）
            console.warn('Unknown field:', field);
        }
    });

    const result = await ContentManager.updateDataBasic(uploadData);

    return result;
});


