import { findUserByUserName } from "../../lib/user";
import { verifyPassword, resetPassword } from "../../lib/password";

export default defineEventHandler(async (event) => {
  const body = await readBody<{ id: string; userName: string; password: string; newPassword: string }>(event);
  const { userName, password, newPassword, id } = body;
  if (!userName || !password) {
    throw createError({
      statusCode: 400,
      message: "请填写用户名和密码",
    });
  }

  const userWithPassword = await findUserByUserName(userName);
  if (!userWithPassword) {

    throw createError({
      statusCode: 401,
      message: "用户不存在",
    });
  }
  const verified = await verifyPassword(userWithPassword.password, password);
  if (!verified) {
    throw createError({
      statusCode: 401,
      message: "原密码错误",
    });
  }
  const res = await resetPassword(id, newPassword)
  return res
});
