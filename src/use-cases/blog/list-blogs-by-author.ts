import { IBlogsRepository, IQueryType } from '@/repositories/blogs';
import { IUsersRepository } from '@/repositories/users';
import { Blog } from 'generated/prisma/browser';

interface IGetBlogsByAuthorUseCaseRequest {
  userId: string;
  authorId: string;
  limit?: number | undefined;
  offset?: number | undefined;
}

interface IGetBlogsByAuthorUseCaseResponse {
  total: number;
  blogs: Blog[] | null;
}

export class ListBlogsByAuthorUseCase {
  constructor(
    private usersRepository: IUsersRepository,
    private blogsRepository: IBlogsRepository,
  ) {}

  async execute({
    userId,
    authorId,
    limit,
    offset,
  }: IGetBlogsByAuthorUseCaseRequest): Promise<IGetBlogsByAuthorUseCaseResponse> {
    const user = await this.usersRepository.findById(userId);

    const query: IQueryType = {};

    if (user?.role === 'user') {
      query.status = 'published';
    }

    const total = await this.blogsRepository.countByAuthor(authorId, query);
    const blogs = await this.blogsRepository.findAllByAuthor(
      authorId,
      query,
      limit,
      offset,
    );

    return {
      total,
      blogs,
    };
  }
}
