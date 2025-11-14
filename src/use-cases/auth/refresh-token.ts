import { IUsersRepository } from '@/repositories/users';
import { CustomError } from '../errors/custom-error';

interface IRefreshTokenUseCaseRequest {
  userId: string;
  refreshToken: string;
}

export class RefreshTokenUseCase {
  constructor(private usersRepository: IUsersRepository) {}

  async execute({
    userId,
    refreshToken,
  }: IRefreshTokenUseCaseRequest): Promise<void> {
    const user = await this.usersRepository.findById(userId);

    if (!user) {
      throw new CustomError({
        httpCode: 401,
        code: 'AuthenticationError',
        message: 'Invalid token.',
      });
    }

    user.refreshToken = refreshToken;

    await this.usersRepository.save(user);
  }
}
