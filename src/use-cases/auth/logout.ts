import { IUsersRepository } from '@/repositories/users';
import { CustomError } from '../errors/custom-error';

interface IResetPasswordUseCaseRequest {
  userId: string;
}

export class LogoutUseCase {
  constructor(private usersRepository: IUsersRepository) {}

  async execute({ userId }: IResetPasswordUseCaseRequest) {
    const user = await this.usersRepository.findById(userId);

    if (!user) {
      throw new CustomError({
        httpCode: 401,
        code: 'AuthenticationError',
        message: 'Invalid credentials.',
      });
    }

    user.refreshToken = null;
    await this.usersRepository.save(user);
  }
}
