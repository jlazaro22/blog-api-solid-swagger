import { app } from '@/app';
import { listUsersQuerySchema } from '@/http/schemas/user';
import { makeListUsersUseCase } from '@/use-cases/factories/make-list-users-use-case';
import { FastifyReply, FastifyRequest } from 'fastify';

export async function listUsers(
  request: FastifyRequest,
  reply: FastifyReply,
): Promise<void> {
  const { limit, offset } = listUsersQuerySchema.parse(request.query);

  try {
    const listUsersUseCase = makeListUsersUseCase();

    const { total, users } = await listUsersUseCase.execute({
      limit,
      offset,
    });

    return reply.code(200).send({
      limit,
      offset,
      total,
      users,
    });
  } catch (error) {
    app.log.error(error, 'Error while getting all users.');
    throw error;
  }
}
