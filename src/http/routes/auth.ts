import { FastifyInstance } from 'fastify';
import { register } from 'http/controllers/v1/register';
import { registerBodySchema, registerResponseSchema } from 'http/schemas/auth';

export async function authRoutes(app: FastifyInstance) {
  app.post(
    '/register',
    {
      schema: {
        tags: ['Auth'],
        description: 'Register a new user',
        body: registerBodySchema,
        response: {
          201: registerResponseSchema,
        },
      },
    },
    register,
  );
}
