import { ContentManager } from "../../lib/content";
export default defineEventHandler(async (event) => {
  try {
    const content = await ContentManager.readPage5Data();
    return content;
  } catch (error) {
    throw createError({
      statusCode: 500,
      message: "Failed to load content"
    });
  }
});