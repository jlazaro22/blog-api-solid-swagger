import { PrismaBlogsRepository } from '@/repositories/prisma/prisma-blogs-repository';
import { PrismaCommentsRepository } from '@/repositories/prisma/prisma-comments-repository';
import { CommentBlogUseCase } from '../comment/comment-blog';

export function makeCommentBlogUseCase() {
  const blogsRepository = new PrismaBlogsRepository();
  const commentsRepository = new PrismaCommentsRepository();

  const commentBlogUseCase = new CommentBlogUseCase(
    commentsRepository,
    blogsRepository,
  );

  return commentBlogUseCase;
}
