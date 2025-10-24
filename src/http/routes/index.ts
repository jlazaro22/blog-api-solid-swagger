import { FastifyInstance, FastifyReply } from 'fastify';
import { healthcheckResponse } from 'http/schemas';
import { authRoutes } from './auth';

export async function v1Routes(app: FastifyInstance) {
  app.get(
    '/',
    {
      // config: { rateLimit: rateLimitRoute('notFound') },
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
        docs: 'https://docs.blog-api.tutorial.com',
        timestamp: new Date().toISOString(),
      });
    },
  );

  app.register(authRoutes, { prefix: '/auth' });
}
