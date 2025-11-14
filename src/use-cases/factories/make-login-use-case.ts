import { PrismaUsersRepository } from '@/repositories/prisma/prisma-users-repository';
import { LoginUseCase } from '../auth/login';

export function makeLoginUseCase() {
  const usersRepository = new PrismaUsersRepository();
  const loginUseCase = new LoginUseCase(usersRepository);

  return loginUseCase;
}
