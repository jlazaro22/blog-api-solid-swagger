import { compare } from 'bcryptjs';

import { IUsersRepository } from '@/repositories/users';
import { User } from 'generated/prisma/client';
import { CustomError } from '../errors/custom-error';

interface ILoginUseCaseRequest {
  email: string;
  password: string;
}

interface ILoginUseCaseResponse {
  user: User;
}

export class LoginUseCase {
  constructor(private usersRepository: IUsersRepository) {}

  async execute({
    email,
    password,
  }: ILoginUseCaseRequest): Promise<ILoginUseCaseResponse> {
    const user = await this.usersRepository.findByEmail(email);

    if (!user) {
      throw new CustomError({
        httpCode: 401,
        code: 'AuthenticationError',
        message: 'Invalid credentials.',
      });
    }

    const passwordMatch = await compare(password, user.password);

    if (!passwordMatch) {
      throw new CustomError({
        httpCode: 401,
        code: 'AuthenticationError',
        message: 'Invalid credentials.',
      });
    }

    return { user };
  }
}
