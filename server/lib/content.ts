import { promises as fs } from 'fs';
import path from 'path';
// 替换原有的 Blob 构造逻辑，使用 Buffer 直接构造文件对象
const getDataPath = (filename: string) => {
  // 线上环境使用绝对路径
  if (process.env.NODE_ENV === 'production') {
    return path.join('/app/public/data', filename); // 假设项目部署在/app目录
  }
  // 开发环境使用项目路径
  return path.join(process.cwd(), 'public/data', filename);
};

const LOGO = getDataPath('logo.json');
const PAGE1 = getDataPath('page1.json');
const PAGE2 = getDataPath('page2.json');
const PAGE3 = getDataPath('page3.json');
const PAGE4 = getDataPath('page4.json');
const PAGE5 = getDataPath('page5.json');
// eslint-disable-next-line @typescript-eslint/no-extraneous-class
export class ContentManager {
  /**
  * 读取logo.json数据
  */
  static async readLogoData() {
    try {
      await fs.access(LOGO); // 新增文件存在检查
      const data = await fs.readFile(LOGO, 'utf-8');
      return JSON.parse(data);
    } catch (error) {
      throw new Error(`文件操作失败: ${error.message}`);
    }
  }
  /**
   * 读取page1.json数据
   */
  static async readPage1Data() {
    try {
      await fs.access(PAGE1); // 新增文件存在检查
      const data = await fs.readFile(PAGE1, 'utf-8');
      return JSON.parse(data);
    } catch (error) {
      throw new Error(`文件操作失败: ${error.message}`);
    }
  }
  /**
   * 读取page2.json数据
   */
  static async readPage2Data() {
    try {
      await fs.access(PAGE2); // 新增文件存在检查
      const data = await fs.readFile(PAGE2, 'utf-8');
      return JSON.parse(data);
    } catch (error) {
      throw new Error(`文件操作失败: ${error.message}`);
    }
  }

  /**
   * 读取page3.json数据
   */
  static async readPage3Data() {
    try {
      await fs.access(PAGE3); // 新增文件存在检查
      const data = await fs.readFile(PAGE3, 'utf-8');
      return JSON.parse(data);
    } catch (error) {
      throw new Error(`文件操作失败: ${error.message}`);
    }
  }


  /**
   * 读取page4.json数据
   */
  static async readPage4Data() {
    try {
      await fs.access(PAGE4); // 新增文件存在检查
      const data = await fs.readFile(PAGE4, 'utf-8');
      return JSON.parse(data);
    } catch (error) {
      throw new Error(`文件操作失败: ${error.message}`);
    }
  }

  /**
 * 读取page3.json数据
 */
  static async readPage5Data() {
    try {
      await fs.access(PAGE5); // 新增文件存在检查
      const data = await fs.readFile(PAGE5, 'utf-8');
      return JSON.parse(data);
    } catch (error) {
      throw new Error(`文件操作失败: ${error.message}`);
    }
  }

  /**
   * 更新logo.json数据
   * @param newData 新的完整数据对象（非数组）
   */
  static async updateDataBasic(newData) {
    try {
      await fs.writeFile(
        LOGO,
        JSON.stringify(newData, null, 2), // 直接序列化对象
        'utf-8'
      );
      return { success: true, msg: '更新成功' };
    } catch (error) {
      throw new Error(`更新logo.json失败: ${error.message}`);
    }
  }


  static async updateDataPage1(newData) {
    try {
      await fs.access(PAGE1); // 新增文件存在检查
      const data = await fs.readFile(PAGE1, 'utf-8');
      const oldData = JSON.parse(data);
      if (newData.rows) {
        newData.rows = JSON.parse(newData.rows);
      }
      const index: number = Number(newData.part)
      oldData[index] = newData;
      await fs.writeFile(
        PAGE1,
        JSON.stringify(oldData, null, 2), // 直接序列化对象
        'utf-8'
      );
      return { success: true, msg: '更新成功' };
    } catch (error) {
      throw new Error(`更新logo.json失败: ${error.message}`);
    }
  }

  static async updateDataPage2(newData: string) {
    try {
      await fs.writeFile(
        PAGE2,
        newData, // 直接序列化对象
        'utf-8'
      );
      return { success: true, msg: '更新成功' };
    } catch (error) {
      throw new Error(`更新page2失败: ${error.message}`);
    }
  }



  static async updateDataPage3(newData: string) {
    try {
      await fs.writeFile(
        PAGE3,
        newData, // 直接序列化对象
        'utf-8'
      );
      return { success: true, msg: '更新成功' };
    } catch (error) {
      throw new Error(`更新page2失败: ${error.message}`);
    }
  }

  static async updateDataPage4(newData: string) {
    try {
      await fs.writeFile(
        PAGE4,
        newData, // 直接序列化对象
        'utf-8'
      );
      return { success: true, msg: '更新成功' };
    } catch (error) {
      throw new Error(`更新page2失败: ${error.message}`);
    }
  }


  static async updateDataPage5(newData) {
    try {
      await fs.writeFile(
        PAGE5,
        JSON.stringify(newData, null, 2), // 直接序列化对象
        'utf-8'
      );
      return { success: true, msg: '更新成功' };
    } catch (error) {
      throw new Error(`更新logo.json失败: ${error.message}`);
    }
  }

}






// 使用示例
// const data = await ContentManager.readData();
// await ContentManager.updateData([...data, { newItem: true }]);

// 将 __dirname 替换为现代ES模块写法
