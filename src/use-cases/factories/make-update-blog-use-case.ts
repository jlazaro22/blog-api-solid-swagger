import { PrismaBlogsRepository } from '@/repositories/prisma/prisma-blogs-repository';
import { PrismaUsersRepository } from '@/repositories/prisma/prisma-users-repository';
import { UpdateBlogUseCase } from '../blog/update-blog';

export function makeUpdateBlogUseCase() {
  const usersRepository = new PrismaUsersRepository();
  const blogsRepository = new PrismaBlogsRepository();

  const updateBlogUseCase = new UpdateBlogUseCase(
    usersRepository,
    blogsRepository,
  );

  return updateBlogUseCase;
}
