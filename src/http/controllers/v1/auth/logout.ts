import { FastifyReply, FastifyRequest } from 'fastify';

import { app } from '@/app';
import { env } from '@/env';
import { makeLogoutUseCase } from '@/use-cases/factories/make-logout-use-case';

export async function logout(
  request: FastifyRequest,
  reply: FastifyReply,
): Promise<void> {
  const { sub: userId } = request.user;

  try {
    const logoutUseCase = makeLogoutUseCase();

    await logoutUseCase.execute({ userId });

    return reply
      .clearCookie('refreshToken', {
        path: '/',
        httpOnly: true,
        secure: env.NODE_ENV === 'production',
        sameSite: 'strict',
      })
      .status(204)
      .send();
  } catch (error) {
    app.log.error(error, 'Error during user logout.');
    throw error;
  }
}
