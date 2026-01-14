import { join } from 'path';
export const uploadConfig = {
    // path: process.env.NODE_ENV == "production" ? '/app/data/uploads/' : join(process.cwd(), 'public/uploads')
    path: process.env.NODE_ENV == "production" ? '/app/data/uploads/' : join(process.cwd(), 'server/routes/resource')
};