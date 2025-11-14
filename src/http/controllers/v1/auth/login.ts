import { FastifyReply, FastifyRequest } from 'fastify';

import { app } from '@/app';
import { env } from '@/env';
import { loginBodySchema } from '@/http/schemas/auth';
import { makeLoginUseCase } from '@/use-cases/factories/make-login-use-case';
import { makeRefreshTokenUseCase } from '@/use-cases/factories/make-refresh-token-use-case';

export async function login(
  request: FastifyRequest,
  reply: FastifyReply,
): Promise<void> {
  const { email, password } = loginBodySchema.parse(request.body);

  try {
    const loginUseCase = makeLoginUseCase();

    const { user } = await loginUseCase.execute({
      email,
      password,
    });

    const accessToken = await reply.jwtSign(
      {
        role: user.role,
      },
      {
        sign: {
          sub: user.id,
          expiresIn: env.ACCESS_TOKEN_EXPIRY,
        },
      },
    );

    const refreshToken = await reply.jwtSign(
      {
        role: user.role,
      },
      {
        sign: {
          sub: user.id,
          expiresIn: env.REFRESH_TOKEN_EXPIRY,
        },
      },
    );

    const refreshTokenUseCase = makeRefreshTokenUseCase();

    await refreshTokenUseCase.execute({
      userId: user.id,
      refreshToken,
    });

    app.log.info(
      {
        userId: user.id,
        token: refreshToken,
      },
      'Refresh token created.',
    );

    app.log.info(
      {
        user: {
          userId: user.id,
          email: user.email,
          role: user.role,
        },
        accessToken,
      },
      'User logged in successfully.',
    );

    return reply
      .setCookie('refreshToken', refreshToken, {
        path: '/',
        httpOnly: true,
        secure: env.NODE_ENV === 'production',
        sameSite: 'strict',
      })
      .code(201)
      .send({
        user: {
          email: user.email,
          role: user.role,
        },
        accessToken,
      });
  } catch (error) {
    app.log.error(error, 'Error during user login.');
    throw error;
  }
}
