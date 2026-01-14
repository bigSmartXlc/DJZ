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
export interface User {
  id: string;
  userName: string;
  password: string;
  roles: string[];
}
export async function findAllUsers() {
  const alluser = await readUserData();
  return alluser;
}

export async function findUserByUserName(userName: string) {
  const alluser = await readUserData();
  return alluser.find((user) => user.userName === userName);
}

export async function findUserById(id: string) {
  const alluser = await readUserData();
  return alluser.find((user) => user.id === id);
}

export async function isAdmin(user?: User) {
  return user && user.roles.includes("ADMIN");
}

async function readUserData() {
  try {
    await fs.access(USER); // 新增文件存在检查
    const data = await fs.readFile(USER, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    throw new Error(`文件操作失败: ${error.message}`);
  }
}
