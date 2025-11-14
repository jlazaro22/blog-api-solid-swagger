import { hash } from 'bcryptjs';

import emailTransport from '@/lib/nodemailer';
import { IUsersRepository } from '@/repositories/users';
import { passResetInfoTemplate } from '@/utils/email-templates/pass-reset-info';
import { CustomError } from '../errors/custom-error';

interface IResetPasswordUseCaseRequest {
  email: string;
  password: string;
}

export class ResetPasswordUseCase {
  constructor(private usersRepository: IUsersRepository) {}

  async execute({ email, password }: IResetPasswordUseCaseRequest) {
    const user = await this.usersRepository.findByEmail(email);

    if (!user) {
      throw new CustomError({
        httpCode: 401,
        code: 'AuthenticationError',
        message: 'Invalid credentials.',
      });
    }

    if (!user.passwordResetToken) {
      throw new CustomError({
        httpCode: 401,
        code: 'TokenNotFoundError',
        message: 'This token is already used.',
      });
    }

    const hashedPassword = await hash(password, 10);

    user.password = hashedPassword;
    user.passwordResetToken = null;

    await this.usersRepository.save(user);

    await emailTransport.sendMail({
      from: '"Linklet" <linklet-api@example.com>',
      to: user.email,
      subject: 'Password Successfully Reset',
      html: passResetInfoTemplate({
        name: user.email,
      }),
    });
  }
}
