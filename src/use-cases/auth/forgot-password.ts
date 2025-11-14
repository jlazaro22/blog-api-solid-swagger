import { env } from '@/env';
import emailTransport from '@/lib/nodemailer';
import { IUsersRepository } from '@/repositories/users';
import { resetLinkTemplate } from '@/utils/email-templates/reset-link';
import { CustomError } from '../errors/custom-error';

interface IForgotPasswordUseCaseRequest {
  email: string;
  passwordResetToken: string;
}

export class ForgotPasswordUseCase {
  constructor(private usersRepository: IUsersRepository) {}

  async execute({ email, passwordResetToken }: IForgotPasswordUseCaseRequest) {
    const user = await this.usersRepository.findByEmail(email);

    if (!user) {
      throw new CustomError({
        httpCode: 401,
        code: 'AuthenticationError',
        message: 'Invalid credentials.',
      });
    }

    user.passwordResetToken = passwordResetToken;

    await this.usersRepository.save(user);

    // send password reset token to user email
    await emailTransport.sendMail({
      from: '"Blog API" <blog-api@example.com>',
      to: user.email,
      subject: 'Password Reset Request',
      html: resetLinkTemplate({
        name: user.email,
        resetLink: `${env.CLIENT_ORIGIN}/auth/reset-password?token=${passwordResetToken}`,
        companyName: 'Blog API',
        currentYear: new Date().getFullYear(),
      }),
    });
  }
}
