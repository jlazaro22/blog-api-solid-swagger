import { PrismaBlogsRepository } from '@/repositories/prisma/prisma-blogs-repository';
import { PrismaUsersRepository } from '@/repositories/prisma/prisma-users-repository';
import { ListBlogsByAuthorUseCase } from '../blog/list-blogs-by-author';

export function makeListBlogsByAuthorUseCase() {
  const usersRepository = new PrismaUsersRepository();
  const blogsRepository = new PrismaBlogsRepository();

  const listBlogsByAuthorUseCase = new ListBlogsByAuthorUseCase(
    usersRepository,
    blogsRepository,
  );

  return listBlogsByAuthorUseCase;
}
