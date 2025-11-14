import { hash } from 'bcryptjs';

import { app } from '@/app';
import { env } from '@/env';
import { IUsersRepository } from '@/repositories/users';
import { User } from 'generated/prisma/client';
import { CustomError } from '../errors/custom-error';

interface IRegisterUseCaseRequest {
  email: string;
  password: string;
  role: User['role'];
}

interface IRegisterUseCaseResponse {
  user: User;
}

export class RegisterUseCase {
  constructor(private usersRepository: IUsersRepository) {}

  async execute({
    email,
    password,
    role,
  }: IRegisterUseCaseRequest): Promise<IRegisterUseCaseResponse> {
    if (role === 'admin' && !env.WHITELIST_ADMINS_MAIL.includes(email)) {
      app.log.warn(
        `User with email ${email} is trying to register as an admin but is not whitelisted.`,
      );

      throw new CustomError({
        httpCode: 403,
        code: 'AuthorizationError',
        message: ' You can not register as an admin.',
      });
    }

    const userExists = await this.usersRepository.findByEmail(email);

    if (userExists) {
      throw new CustomError({
        httpCode: 409,
        code: 'ConflictError',
        message: 'User already exists.',
      });
    }

    const hashedPassword = await hash(password, 10);

    const user = await this.usersRepository.create({
      email,
      password: hashedPassword,
      role,
    });

    return { user };
  }
}
