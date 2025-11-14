import { FastifyReply, FastifyRequest } from 'fastify';

import { app } from '@/app';
import { makeGetUserUseCase } from '@/use-cases/factories/make-get-user-use-case';

export async function getCurrentUSer(
  request: FastifyRequest,
  reply: FastifyReply,
): Promise<void> {
  const { sub: userId } = request.user;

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
    app.log.error(error, 'Error while getting the current user.');
    throw error;
  }
}
