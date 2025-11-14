import { IBlogsRepository } from '@/repositories/blogs';
import { IUsersRepository } from '@/repositories/users';
import { CustomError } from '../errors/custom-error';
import { app } from '@/app';
import { deleteFromCloudinary } from '@/lib/cloudinary';

interface IDeleteBlogUseCaseRequest {
  userId: string;
  blogId: string;
}

export class DeleteBlogUseCase {
  constructor(
    private usersRepository: IUsersRepository,
    private blogsRepository: IBlogsRepository,
  ) {}

  async execute({ userId, blogId }: IDeleteBlogUseCaseRequest) {
    const user = await this.usersRepository.findById(userId);
    const blog = await this.blogsRepository.findById(blogId);

    if (!blog) {
      throw new CustomError({
        httpCode: 404,
        code: 'NotFoundError',
        message: 'Blog not found.',
      });
    }

    if (blog.authorId !== userId && user?.role !== 'admin') {
      app.log.warn(
        { userId, blog },
        'A user tried to update a blog without permissions.',
      );

      throw new CustomError({
        httpCode: 403,
        code: 'AuthorizationError',
        message: 'Access denied, insufficient permissions.',
      });
    }

    const bannerPublicId = blog.bannerPublicId;

    if (bannerPublicId) {
      await deleteFromCloudinary([bannerPublicId]);

      app.log.info(
        {
          bannerPublicId,
        },
        'Blog banner deleted from Cloudinary.',
      );
    }

    await this.blogsRepository.delete(blogId);
    app.log.info({ blogId }, 'Blog deleted successfully.');
  }
}
