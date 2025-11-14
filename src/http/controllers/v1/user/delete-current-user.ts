import { app } from '@/app';
import { env } from '@/env';
import { makeDeleteUserUseCase } from '@/use-cases/factories/make-delete-user-use-case';
import { FastifyReply, FastifyRequest } from 'fastify';

export async function deleteCurrentUser(
  request: FastifyRequest,
  reply: FastifyReply,
): Promise<void> {
  const { sub: userId } = request.user;

  try {
    const deleteUserUseCase = makeDeleteUserUseCase();

    await deleteUserUseCase.execute({ userId });

    reply
      .clearCookie('refreshToken', {
        path: '/',
        httpOnly: true,
        secure: env.NODE_ENV === 'production',
        sameSite: 'strict',
      })
      .code(204);
  } catch (error) {
    app.log.error(error, 'Error while deleting the user.');
    throw error;
  }
}
