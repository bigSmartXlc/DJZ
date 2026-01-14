import { pbkdf2Sync, randomBytes, timingSafeEqual } from 'crypto';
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
const USER = getDataPath('user.json');


export async function resetPassword(id: string, newPassword: string) {
  try {
    await fs.access(USER); // 新增文件存在检查
    const data = await fs.readFile(USER, 'utf-8');
    const users = JSON.parse(data);
    //修改用户的1的密码
    for (const user of users) {
      if (user.id === id) {
        user.password = await hashPassword(newPassword);
      }
    }
    await fs.writeFile(
      USER,
      JSON.stringify(users, null, 2), // 直接序列化对象
      'utf-8'
    );
    return { success: true, msg: '更新成功' };
  } catch (error) {
    throw new Error(`操作失败: ${error.message}`);
  }
}

// 密码哈希参数配置
const ITERATIONS = 100000;
const KEY_LENGTH = 64; // 512-bit
const DIGEST = 'sha512';
const SALT_LENGTH = 16; // 128-bit

export async function hashPassword(plainPassword: string) {
  const salt = randomBytes(SALT_LENGTH).toString('hex');
  const hash = pbkdf2Sync(
    plainPassword,
    salt,
    ITERATIONS,
    KEY_LENGTH,
    DIGEST
  ).toString('hex');

  return `${salt}:${hash}`;
}

export async function verifyPassword(storedHash: string, plainPassword: string) {
  const [salt, originalHash] = storedHash.split(':');
  if (!salt || !originalHash) {
    throw new Error('Invalid hash format');
  }

  const generatedHash = pbkdf2Sync(
    plainPassword,
    salt,
    ITERATIONS,
    KEY_LENGTH,
    DIGEST
  ).toString('hex');

  return timingSafeEqual(
    Buffer.from(generatedHash, 'hex'),
    Buffer.from(originalHash, 'hex')
  );
}
