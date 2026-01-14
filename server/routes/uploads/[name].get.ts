import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { lookup } from 'mime-types'
import { uploadConfig } from '../../lib/config'
export default defineEventHandler(async event => {
    const filename = decodeURIComponent(event.context.params?.name || '')
    console.log('1111111111111111111111', filename);
    const filePath = join(uploadConfig.path, filename)

    if (existsSync(filePath)) {
        const data = readFileSync(filePath)
        const mimeType = lookup(filename) || 'application/octet-stream'
        event.res.setHeader('Content-Type', mimeType)
        return data
    }

    throw createError({ statusCode: 404, message: 'File not found' })
})