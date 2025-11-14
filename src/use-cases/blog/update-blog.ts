import { app } from '@/app';
import { uploadToCloudinary } from '@/lib/cloudinary';
import { IBlogsRepository } from '@/repositories/blogs';
import { IUsersRepository } from '@/repositories/users';
import { Blog } from 'generated/prisma/client';
import { CustomError } from '../errors/custom-error';

interface IUpdateBlogUseCaseRequest {
  userId: string;
  blogId: string;
  fileBuffer?: Buffer<ArrayBufferLike> | undefined;
  title?: string | undefined;
  content?: string | undefined;
  status: Blog['status'] | undefined;
}

interface IUpdateBlogUseCaseResponse {
  blog: Blog;
}

export class UpdateBlogUseCase {
  constructor(
    private usersRepository: IUsersRepository,
    private blogsRepository: IBlogsRepository,
  ) {}

  async execute({
    userId,
    blogId,
    fileBuffer,
    title,
    content,
    status,
  }: IUpdateBlogUseCaseRequest): Promise<IUpdateBlogUseCaseResponse> {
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

    if (fileBuffer && fileBuffer.length > 0) {
      const publicId = blog.bannerPublicId;
      const data = await uploadToCloudinary(
        fileBuffer,
        publicId ? publicId.replace('blog-api/', '') : '',
      );

      if (!data) {
        app.log.error('Error while uploading blog banner image to cloudinary.');

        throw new CustomError({
          httpCode: 500,
          code: 'ServerError',
          message: 'Internal server error.',
        });
      }

      blog.bannerPublicId = data.public_id;
      blog.bannerUrl = data.url;
      blog.bannerWidth = data.width;
      blog.bannerHeight = data.height;
    }

    if (title) blog.title = title;
    if (content) blog.content = content;
    if (status) blog.status = status;

    await this.blogsRepository.save(blog);
    app.log.info({ blog }, 'Blog updated successfully.');

    return { blog };
  }
}
