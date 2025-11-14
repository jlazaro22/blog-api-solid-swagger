import { IUsersRepository } from '@/repositories/users';
import { User } from 'generated/prisma/client';
import { CustomError } from '../errors/custom-error';

interface IGetUserUseCaseRequest {
  userId: string;
}

interface IGetUserUseCaseResponse {
  user: User | null;
}

export class GetUserUseCase {
  constructor(private usersRepository: IUsersRepository) {}

  async execute({
    userId,
  }: IGetUserUseCaseRequest): Promise<IGetUserUseCaseResponse> {
    const user = await this.usersRepository.findById(userId);

    if (!user) {
      throw new CustomError({
        httpCode: 404,
        code: 'NotFoundError',
        message: 'User not found.',
      });
    }

    return { user };
  }
}
