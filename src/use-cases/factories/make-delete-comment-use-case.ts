import { PrismaBlogsRepository } from '@/repositories/prisma/prisma-blogs-repository';
import { PrismaCommentsRepository } from '@/repositories/prisma/prisma-comments-repository';
import { PrismaUsersRepository } from '@/repositories/prisma/prisma-users-repository';
import { DeleteCommentUseCase } from '../comment/delete-comment';

export function makeDeleteCommentUseCase() {
  const usersRepository = new PrismaUsersRepository();
  const blogsRepository = new PrismaBlogsRepository();
  const commentsRepository = new PrismaCommentsRepository();

  const deleteCommentUseCase = new DeleteCommentUseCase(
    usersRepository,
    blogsRepository,
    commentsRepository,
  );

  return deleteCommentUseCase;
}
