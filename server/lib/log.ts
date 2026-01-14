import { promises as fs } from 'fs';
import path from 'path';

const getDataPath = (filename: string) => {
  // 线上环境使用绝对路径
  if (process.env.NODE_ENV === 'production') {
    return path.join('/app/public/data', filename); // 假设项目部署在/app目录
  }
  // 开发环境使用项目路径
  return path.join(process.cwd(), 'public/data', filename);
};
const JSON_PATH = getDataPath('logo.json');
// eslint-disable-next-line @typescript-eslint/no-extraneous-class
export class ContentManager {
  /**
   * 读取page1.json数据
   */
  static async readData() {
    try {
      await fs.access(JSON_PATH); // 新增文件存在检查
      const data = await fs.readFile(JSON_PATH, 'utf-8');
      return JSON.parse(data);
    } catch (error) {
      throw new Error(`文件操作失败: ${error.message}`);
    }
  }

  /**
   * 更新logo.json数据
   * @param newData 新的完整数据内容
   */
  static async updateData(newData) {
    try {
      if (!Array.isArray(newData)) {
        throw new Error('数据格式必须为数组');
      }

      await fs.writeFile(
        JSON_PATH,
        JSON.stringify(newData, null, 2),
        'utf-8'
      );
      return true;
    } catch (error) {
      throw new Error(`更新page1.json失败: ${error.message}`);
    }
  }
}

// 使用示例
// const data = await ContentManager.readData();
// await ContentManager.updateData([...data, { newItem: true }]);

// 将 __dirname 替换为现代ES模块写法
