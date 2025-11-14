import { PrismaUsersRepository } from '@/repositories/prisma/prisma-users-repository';
import { UpdateCurrentUserUseCase } from '../user/update-current-user';

export function makeUpdateCurrentUserUseCase() {
  const usersRepository = new PrismaUsersRepository();
  const updateCurrentUserUseCase = new UpdateCurrentUserUseCase(
    usersRepository,
  );

  return updateCurrentUserUseCase;
}
