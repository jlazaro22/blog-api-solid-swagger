import { FastifyInstance, FastifyReply } from 'fastify';

import { healthcheckResponse } from '@/http/schemas';
import { authRoutes } from './auth';
import { blogRoutes } from './blog';
import { commentRoutes } from './comment';
import { likeRoutes } from './like';
import { userRoutes } from './user';

export async function v1Routes(app: FastifyInstance) {
  app.get(
    '/',
    {
      // config: { rateLimit: rateLimitRoute('basic') },
      schema: {
        tags: ['Healthcheck'],
        description: 'API Healthcheck',
        response: {
          200: healthcheckResponse,
        },
      },
    },
    (_, reply: FastifyReply) => {
      reply.code(200).send({
        message: '🚀 API is live.',
        status: 'ok',
        version: '1.0.0',
        docs: 'http://localhost:3000/api/v1/docs',
        timestamp: new Date().toISOString(),
      });
    },
  );

  app.register(authRoutes, { prefix: '/auth' });
  app.register(userRoutes, { prefix: '/users' });
  app.register(blogRoutes, { prefix: '/blogs' });
  app.register(likeRoutes, { prefix: '/likes' });
  app.register(commentRoutes, { prefix: '/comments' });
}
