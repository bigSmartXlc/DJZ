import fs from 'fs'
import path from 'path'

export default defineEventHandler(async (event) => {
  const { filename } = await readBody(event)
  
  if (!filename) {
    throw createError({
      statusCode: 400,
      message: '文件名不能为空'
    })
  }

  const filePath = path.join(process.cwd(), 'public', 'uploads', filename)
  
  try {
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath)
      return { success: true, message: '文件删除成功' }
    } else {
      throw createError({
        statusCode: 404,
        message: '文件不存在'
      })
    }
  } catch (error) {
    throw createError({
      statusCode: 500,
      message: '文件删除失败'
    })
  }
})