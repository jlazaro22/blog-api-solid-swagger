import { FastifyReply, FastifyRequest } from 'fastify';

import { app } from '@/app';
import { forgotPasswordBodySchema } from '@/http/schemas/auth';
import { makeForgotPasswordUseCase } from '@/use-cases/factories/make-forgot-password-use-case';

export async function forgotPassword(
  request: FastifyRequest,
  reply: FastifyReply,
): Promise<void> {
  const { email } = forgotPasswordBodySchema.parse(request.body);

  try {
    const passwordResetToken = app.jwt.sign(
      {
        email,
      },
      {
        expiresIn: '1h',
      },
    );

    const forgotPasswordUseCase = makeForgotPasswordUseCase();

    await forgotPasswordUseCase.execute({
      email,
      passwordResetToken,
    });

    return reply.status(204).send();
  } catch (error) {
    app.log.error(error, 'Error during sending forgot password email.');
    throw error;
  }
}
