import { PrismaBlogsRepository } from '@/repositories/prisma/prisma-blogs-repository';
import { PrismaUsersRepository } from '@/repositories/prisma/prisma-users-repository';
import { GetBlogBySlugUseCase } from '../blog/get-blog-by-slug';

export function makeGetBlogBySlugUseCase() {
  const usersRepository = new PrismaUsersRepository();
  const blogsRepository = new PrismaBlogsRepository();

  const getBlogBySlugUseCase = new GetBlogBySlugUseCase(
    usersRepository,
    blogsRepository,
  );

  return getBlogBySlugUseCase;
}
