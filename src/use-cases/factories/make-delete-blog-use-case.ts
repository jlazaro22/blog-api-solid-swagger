import { PrismaBlogsRepository } from '@/repositories/prisma/prisma-blogs-repository';
import { PrismaUsersRepository } from '@/repositories/prisma/prisma-users-repository';
import { DeleteBlogUseCase } from '../blog/delete-blog';

export function makeDeleteBlogUseCase_() {
  const usersRepository = new PrismaUsersRepository();
  const blogsRepository = new PrismaBlogsRepository();

  const deleteBlogUseCase = new DeleteBlogUseCase(
    usersRepository,
    blogsRepository,
  );

  return deleteBlogUseCase;
}
