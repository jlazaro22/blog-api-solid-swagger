import { app } from '@/app';
import { uploadToCloudinary } from '@/lib/cloudinary';
import { IBlogsRepository } from '@/repositories/blogs';
import { generateSlug } from '@/utils';
import { Blog } from 'generated/prisma/client';
import { CustomError } from '../errors/custom-error';

interface ICreateBlogUseCaseRequest {
  userId: string;
  fileBuffer: Buffer<ArrayBufferLike>;
  title: string;
  content: string;
  status: Blog['status'];
}

interface ICreateBlogUseCaseResponse {
  blog: Blog;
}

type BlogBanner = Pick<
  Blog,
  'bannerPublicId' | 'bannerUrl' | 'bannerWidth' | 'bannerHeight'
>;

export class CreateBlogUseCase {
  constructor(private blogsRepository: IBlogsRepository) {}

  async execute({
    userId,
    fileBuffer,
    title,
    content,
    status,
  }: ICreateBlogUseCaseRequest): Promise<ICreateBlogUseCaseResponse> {
    const data = await uploadToCloudinary(fileBuffer, '');

    if (!data) {
      app.log.error('Error while uploading blog banner image to cloudinary.');

      throw new CustomError({
        httpCode: 500,
        code: 'ServerError',
        message: 'Internal server error cloudinary.',
      });
    }

    const slug = generateSlug(title);

    const banner: BlogBanner = {
      bannerPublicId: data.public_id,
      bannerUrl: data.url,
      bannerWidth: data.width,
      bannerHeight: data.height,
    };

    const blog = await this.blogsRepository.create({
      title,
      slug,
      content,
      ...banner,
      status,
      authorId: userId,
    });

    app.log.info({ blog }, 'Blog created successfully.');

    return { blog };
  }
}
