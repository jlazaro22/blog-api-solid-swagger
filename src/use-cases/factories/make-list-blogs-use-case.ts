import { PrismaBlogsRepository } from '@/repositories/prisma/prisma-blogs-repository';
import { PrismaUsersRepository } from '@/repositories/prisma/prisma-users-repository';
import { ListBlogsUseCase } from '../blog/list-blogs';

export function makeListBlogsUseCase() {
  const usersRepository = new PrismaUsersRepository();
  const blogsRepository = new PrismaBlogsRepository();
  const listBlogsUseCase = new ListBlogsUseCase(
    usersRepository,
    blogsRepository,
  );

  return listBlogsUseCase;
}
