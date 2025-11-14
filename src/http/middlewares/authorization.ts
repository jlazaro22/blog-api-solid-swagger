import { FastifyReply, FastifyRequest } from 'fastify';
import { User } from 'generated/prisma/client';

export function authorization(roles: User['role'][]) {
  return async (request: FastifyRequest, reply: FastifyReply) => {
    const { role } = request.user;

    if (!roles.includes(role)) {
      return reply.code(403).send({
        code: 'AuthorizationError',
        message: 'Access denied, insufficient permissions.',
      });
    }
  };
}
