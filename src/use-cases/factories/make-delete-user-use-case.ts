import { PrismaBlogsRepository } from '@/repositories/prisma/prisma-blogs-repository';
import { PrismaUsersRepository } from '@/repositories/prisma/prisma-users-repository';
import { DeleteUserUseCase } from '../user/delete-user';

export function makeDeleteUserUseCase() {
  const usersRepository = new PrismaUsersRepository();
  const blogsRepository = new PrismaBlogsRepository();
  const deleteUserUseCase = new DeleteUserUseCase(
    usersRepository,
    blogsRepository,
  );

  return deleteUserUseCase;
}
