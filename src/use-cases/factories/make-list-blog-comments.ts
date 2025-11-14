import { PrismaBlogsRepository } from '@/repositories/prisma/prisma-blogs-repository';
import { PrismaCommentsRepository } from '@/repositories/prisma/prisma-comments-repository';
import { ListBlogCommentsUseCase } from '../comment/list-blog-comments';

export function makeListBlogCommentsUseCase() {
  const commentsRepository = new PrismaCommentsRepository();
  const blogsRepository = new PrismaBlogsRepository();

  const listBlogCommentsUseCase = new ListBlogCommentsUseCase(
    commentsRepository,
    blogsRepository,
  );

  return listBlogCommentsUseCase;
}
