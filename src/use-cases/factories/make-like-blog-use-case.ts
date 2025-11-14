import { PrismaBlogsRepository } from '@/repositories/prisma/prisma-blogs-repository';
import { PrismaLikesRepository } from '@/repositories/prisma/prisma-likes-repository';
import { LikeBlogUseCase } from '../like/like-blog';

export function makeLikeBlogUseCase() {
  const blogsRepository = new PrismaBlogsRepository();
  const likesRepository = new PrismaLikesRepository();

  const likeBlogUseCase = new LikeBlogUseCase(blogsRepository, likesRepository);

  return likeBlogUseCase;
}
