import { app } from '@/app';
import { IBlogsRepository } from '@/repositories/blogs';
import { ICommentsRepository } from '@/repositories/comments';
import { IUsersRepository } from '@/repositories/users';
import { CustomError } from '../errors/custom-error';

interface IDeleteCommentUseCaseRequest {
  currentUserId: string;
  commentId: string;
}

export class DeleteCommentUseCase {
  constructor(
    private usersRepository: IUsersRepository,
    private blogsRepository: IBlogsRepository,
    private commentsRepository: ICommentsRepository,
  ) {}

  async execute({
    currentUserId,
    commentId,
  }: IDeleteCommentUseCaseRequest): Promise<void> {
    const user = await this.usersRepository.findById(currentUserId);
    const comment = await this.commentsRepository.findById(commentId);

    if (!comment) {
      throw new CustomError({
        httpCode: 404,
        code: 'NotFoundError',
        message: 'Comment not found.',
      });
    }

    if (comment.userId !== currentUserId && user?.role !== 'admin') {
      app.log.warn(
        { userId: currentUserId, comment },
        'A user tried to delete a comment without permissions.',
      );

      throw new CustomError({
        httpCode: 403,
        code: 'AuthorizationError',
        message: 'Access denied, insufficient permissions.',
      });
    }

    await this.commentsRepository.delete(commentId);
    app.log.info({ commentId }, 'Comment deleted successfully.');

    const blog = await this.blogsRepository.findById(comment.blogId);

    if (!blog) {
      throw new CustomError({
        httpCode: 404,
        code: 'NotFoundError',
        message: 'Blog not found.',
      });
    }

    blog.commentsCount ? blog.commentsCount-- : (blog.commentsCount = 0);
    await this.blogsRepository.save(blog);
    app.log.info(
      { blogId: blog.id, commentsCount: blog.commentsCount },
      'Blog comments count updated.',
    );
  }
}
