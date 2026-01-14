import { ContentManager } from "../../lib/content";
export default defineEventHandler(async () => {
  try {
    const content = await ContentManager.readLogoData();
    return content;
  } catch (error) {
    throw createError({
      statusCode: 500,
      message: error
    });
  }
});