import { app } from '@/app';
import { deleteFromCloudinary } from '@/lib/cloudinary';
import { IBlogsRepository } from '@/repositories/blogs';
import { IUsersRepository } from '@/repositories/users';

interface IDeleteUserUseCaseRequest {
  userId: string;
}

export class DeleteUserUseCase {
  constructor(
    private usersRepository: IUsersRepository,
    private blogsRepository: IBlogsRepository,
  ) {}

  async execute({ userId }: IDeleteUserUseCaseRequest) {
    const blogs = await this.blogsRepository.findAllByUserId(userId);
    const publicIds = blogs?.map((blog) => blog.bannerPublicId);

    if (publicIds?.length) {
      await deleteFromCloudinary(publicIds);

      app.log.info(
        {
          publicIds,
        },
        'Multiple blog banners deleted from Cloudinary.',
      );
    }

    await this.blogsRepository.deleteAllByUserId(userId);
    app.log.info({ userId, blogs }, 'Multiple blogs deleted.');

    await this.usersRepository.delete(userId);
    app.log.info({ userId }, 'User account deleted successfully.');
  }
}
