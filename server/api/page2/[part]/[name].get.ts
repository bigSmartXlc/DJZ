import { ContentManager } from "../../../lib/content";
export default defineEventHandler(async (event) => {
    const params = getRouterParams(event)
    const decodedName = decodeURIComponent(params.name) // 解码中文
    const decodedPart = decodeURIComponent(params.part) // 解码中文
    try {
        const content = await ContentManager.readPage2Data();
        let data: object | undefined = {}
        content.services?.find((item) => {
            if (item.name === decodedPart) {
                item.part.find((n) => {
                    if (n.name === decodedName) {
                        data = n
                    }
                })
            }
        })
        return data
    } catch (_error) {
        throw createError({
            statusCode: 500,
            message: _error
        });
    }
});