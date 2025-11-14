import { PrismaUsersRepository } from '@/repositories/prisma/prisma-users-repository';
import { RefreshTokenUseCase } from '../auth/refresh-token';

export function makeRefreshTokenUseCase() {
  const usersRepository = new PrismaUsersRepository();
  const refreshTokenUseCase = new RefreshTokenUseCase(usersRepository);

  return refreshTokenUseCase;
}
