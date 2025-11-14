import { PrismaBlogsRepository } from '@/repositories/prisma/prisma-blogs-repository';
import { PrismaLikesRepository } from '@/repositories/prisma/prisma-likes-repository';
import { UnlikeBlogUseCase } from '../like/unlike-blog';

export function makeUnlikeBlogUseCase() {
  const blogsRepository = new PrismaBlogsRepository();
  const likesRepository = new PrismaLikesRepository();

  const unlikeBlogUseCase = new UnlikeBlogUseCase(
    blogsRepository,
    likesRepository,
  );

  return unlikeBlogUseCase;
}
