import { app } from '@/app';
import { getOrDeleteUserByIdParamsSchema } from '@/http/schemas/user';
import { makeDeleteUserUseCase } from '@/use-cases/factories/make-delete-user-use-case';
import { FastifyReply, FastifyRequest } from 'fastify';

export async function deleteUserById(
  request: FastifyRequest,
  reply: FastifyReply,
): Promise<void> {
  const { userId } = getOrDeleteUserByIdParamsSchema.parse(request.params);

  try {
    const deleteUserUseCase = makeDeleteUserUseCase();

    await deleteUserUseCase.execute({ userId });

    reply.code(204);
  } catch (error) {
    app.log.error(error, 'Error while deleting the user.');
    throw error;
  }
}
