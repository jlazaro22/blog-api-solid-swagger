import { PrismaBlogsRepository } from '@/repositories/prisma/prisma-blogs-repository';
import { CreateBlogUseCase } from '../blog/create-blog';

export function makeCreateBlogUseCase() {
  const blogsRepository = new PrismaBlogsRepository();
  const createBlogUseCase = new CreateBlogUseCase(blogsRepository);

  return createBlogUseCase;
}
