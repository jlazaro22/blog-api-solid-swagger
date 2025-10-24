import { FastifyReply, FastifyRequest } from 'fastify';

export async function register(
  request: FastifyRequest,
  reply: FastifyReply,
): Promise<void> {
  // ...
  reply.code(201).send({
    message: 'User registered successfully',
    user: {
      username: 'John Doe',
      email: 'Y8Vp9@example.com',
      role: 'user',
    },
  });
}
