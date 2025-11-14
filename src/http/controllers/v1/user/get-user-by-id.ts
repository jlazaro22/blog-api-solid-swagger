import { app } from '@/app';
import { getOrDeleteUserByIdParamsSchema } from '@/http/schemas/user';
import { makeGetUserUseCase } from '@/use-cases/factories/make-get-user-use-case';
import { FastifyReply, FastifyRequest } from 'fastify';

export async function getUserById(
  request: FastifyRequest,
  reply: FastifyReply,
): Promise<void> {
  const { userId } = getOrDeleteUserByIdParamsSchema.parse(request.params);

  try {
    const getUserByIdUseCase = makeGetUserUseCase();

    const { user } = await getUserByIdUseCase.execute({ userId });

    return reply.status(200).send({
      ...user,
      password: undefined,
      passwordResetToken: undefined,
      refreshToken: undefined,
    });
  } catch (error) {
    app.log.error(error, 'Error while getting the user.');
    throw error;
  }
}
