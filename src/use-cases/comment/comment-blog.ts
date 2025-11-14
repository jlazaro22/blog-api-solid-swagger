import DOMPurify from 'dompurify';
import { Comment } from 'generated/prisma/client';
import { JSDOM } from 'jsdom';

import { app } from '@/app';
import { IBlogsRepository } from '@/repositories/blogs';
import { ICommentsRepository } from '@/repositories/comments';
import { CustomError } from '../errors/custom-error';

const window = new JSDOM('').window;
const purify = DOMPurify(window);

interface ICommentBlogUseCaseRequest {
  userId: string;
  blogId: string;
  content: string;
}

interface ICommentBlogUseCaseResponse {
  comment: Comment;
}

export class CommentBlogUseCase {
  constructor(
    private commentsRepository: ICommentsRepository,
    private blogsRepository: IBlogsRepository,
  ) {}

  async execute({
    userId,
    blogId,
    content,
  }: ICommentBlogUseCaseRequest): Promise<ICommentBlogUseCaseResponse> {
    const blog = await this.blogsRepository.findById(blogId);

    if (!blog) {
      throw new CustomError({
        httpCode: 404,
        code: 'NotFoundError',
        message: 'Blog not found.',
      });
    }

    const cleanContent = purify.sanitize(content);

    const comment = await this.commentsRepository.create({
      userId,
      blogId,
      content: cleanContent,
    });
    app.log.info(comment, 'New comment created.');

    blog.commentsCount ? blog.commentsCount++ : (blog.commentsCount = 1);
    await this.blogsRepository.save(blog);

    return {
      comment,
    };
  }
}
