import { ContentManager } from "../../lib/content";
export default defineEventHandler(async (event) => {
    const params = getRouterParams(event)
    const decodedName = decodeURIComponent(params.name) // 解码中文
    try {
        const content = await ContentManager.readPage4Data();
        const res = content?.notices?.find((item) => item.title === decodedName);
        return res;
    } catch (_error) {
        throw createError({
            statusCode: 500,
            message: _error
        });
    }
});