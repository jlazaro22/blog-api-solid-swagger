import { FastifyReply, FastifyRequest } from 'fastify';

import { app } from '@/app';
import {
  resetPasswordBodySchema,
  resetPasswordQuerySchema,
} from '@/http/schemas/auth';
import { makeResetPasswordUseCase } from '@/use-cases/factories/make-reset-password-use-case';

type ResetLinkPayload = {
  email: string;
};

export async function resetPassword(
  request: FastifyRequest,
  reply: FastifyReply,
): Promise<void> {
  const { token: passwordResetToken } = resetPasswordQuerySchema.parse(
    request.query,
  );
  const { password } = resetPasswordBodySchema.parse(request.body);

  try {
    const { email } = app.jwt.verify(passwordResetToken) as ResetLinkPayload;
    const resetPasswordUseCase = makeResetPasswordUseCase();

    await resetPasswordUseCase.execute({
      email,
      password,
    });

    return reply.status(204).send();
  } catch (error) {
    app.log.error(error, 'Error during reset password.');
    throw error;
  }
}
