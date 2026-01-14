import { findUserByUserName } from "../../lib/user";
import { serialize, sign } from "../../lib/cookie";
import { verifyPassword, hashPassword } from "../../lib/password";

export default defineEventHandler(async (event) => {
  const body = await readBody<{ userName: string; password: string; rememberMe: boolean }>(event);

  const { userName, password, rememberMe } = body;
  if (!userName || !password) {
    throw createError({
      statusCode: 400,
      message: "UserName address and password are required",
    });
  }

  const userWithPassword = await findUserByUserName(userName);
  if (!userWithPassword) {
    throw createError({
      statusCode: 401,
      message: "用户不存在",
    });
  }
  const hashPassword1: string = await hashPassword(password);
  console.log("hashPassword1", hashPassword1);
  const verified = await verifyPassword(userWithPassword.password, password);
  if (!verified) {
    throw createError({
      statusCode: 401,
      message: "密码错误",
    });
  }

  const config = useRuntimeConfig();

  const session = serialize({ userId: userWithPassword.id });
  const signedSession = sign(session, config.cookieSecret);

  setCookie(event, config.cookieName, signedSession, {
    httpOnly: true,
    path: "/",
    sameSite: "strict",
    // secure: process.env.NODE_ENV === "production",
    secure: false,
    expires: rememberMe
      ? new Date(Date.now() + parseInt(config.cookieRememberMeExpires))
      : new Date(Date.now() + parseInt(config.cookieExpires)),
  });

  const { password: _password, ...userWithoutPassword } = userWithPassword;

  return {
    user: userWithoutPassword,
  };
});
