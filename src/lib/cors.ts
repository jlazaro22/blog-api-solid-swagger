import { FastifyCorsOptions } from '@fastify/cors';

import { app } from '@/app';
import { env } from '@/env';

export const corsOptions: FastifyCorsOptions = {
  origin: (origin, cb) => {
    if (
      env.NODE_ENV === 'development' ||
      !origin ||
      env.WHITELIST_ORIGINS.includes(origin)
    ) {
      cb(null, true);
    } else {
      cb(new Error(`CORS error: ${origin} is not allowed.`), false);
      app.log.warn(`CORS error: ${origin} is not allowed.`);
    }
  },
  // credentials: true,
};
