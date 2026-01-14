import { ContentManager } from "../../lib/content";
import { isAdmin } from "../../lib/user";
export default defineEventHandler(async (event) => {
  if (!isAdmin(event.context.user)) {
    throw createError({
      statusCode: 401,
      message: "您没有权限访问此资源",
    });
  }
  //获取body中的数据
  const data = await readBody(event);
  const oldContent = await ContentManager.updateDataPage2(JSON.stringify(data, null, 2));
  return oldContent;
});