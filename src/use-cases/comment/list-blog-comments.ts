import { IBlogsRepository } from '@/repositories/blogs';
import { ICommentsRepository } from '@/repositories/comments';
import { Comment } from 'generated/prisma/client';
import { CustomError } from '../errors/custom-error';

interface IListBlogCommentsUseCaseRequest {
  blogId: string;
}

interface IListBlogCommentsUseCaseResponse {
  comments: Comment[] | null;
}

export class ListBlogCommentsUseCase {
  constructor(
    private commentsRepository: ICommentsRepository,
    private blogsRepository: IBlogsRepository,
  ) {}

  async execute({
    blogId,
  }: IListBlogCommentsUseCaseRequest): Promise<IListBlogCommentsUseCaseResponse> {
    const blog = await this.blogsRepository.findById(blogId);

    if (!blog) {
      throw new CustomError({
        httpCode: 404,
        code: 'NotFoundError',
        message: 'Blog not found.',
      });
    }

    const comments = await this.commentsRepository.findAllByBlogId(blogId);

    return { comments };
  }
}
