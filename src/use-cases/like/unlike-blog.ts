import { app } from '@/app';
import { IBlogsRepository } from '@/repositories/blogs';
import { ILikesRepository } from '@/repositories/likes';
import { CustomError } from '../errors/custom-error';

interface IUnlikeBlogUseCaseRequest {
  userId: string;
  blogId: string;
}

export class UnlikeBlogUseCase {
  constructor(
    private blogsRepository: IBlogsRepository,
    private likesRepository: ILikesRepository,
  ) {}

  async execute({ userId, blogId }: IUnlikeBlogUseCaseRequest): Promise<void> {
    const existingLike = await this.likesRepository.findOne(blogId, userId);

    if (!existingLike) {
      throw new CustomError({
        httpCode: 404,
        code: 'NotFoundError',
        message: 'Like not found.',
      });
    }

    await this.likesRepository.delete(existingLike.id);

    const blog = await this.blogsRepository.findById(blogId);

    if (!blog) {
      throw new CustomError({
        httpCode: 404,
        code: 'NotFoundError',
        message: 'Blog not found.',
      });
    }

    blog.likesCount ? blog.likesCount-- : (blog.likesCount = 0);

    await this.blogsRepository.save(blog);
    app.log.info(
      { userId, blogId: blog.id, likesCount: blog.likesCount },
      'Blog disliked successfully.',
    );
  }
}
