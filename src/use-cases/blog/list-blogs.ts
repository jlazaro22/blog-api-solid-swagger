import { IBlogsRepository, IQueryType } from '@/repositories/blogs';
import { IUsersRepository } from '@/repositories/users';
import { Blog } from 'generated/prisma/client';

interface IListBlogsUseCaseRequest {
  userId: string;
  limit?: number | undefined;
  offset?: number | undefined;
}

interface IListBlogsUseCaseResponse {
  total: number;
  blogs: Blog[] | null;
}

export class ListBlogsUseCase {
  constructor(
    private usersRepository: IUsersRepository,
    private blogsRepository: IBlogsRepository,
  ) {}

  async execute({
    userId,
    limit,
    offset,
  }: IListBlogsUseCaseRequest): Promise<IListBlogsUseCaseResponse> {
    const user = await this.usersRepository.findById(userId);

    const query: IQueryType = {};

    if (user?.role === 'user') {
      query.status = 'published';
    }

    const total = await this.blogsRepository.count(query);
    const blogs = await this.blogsRepository.findAll(query, limit, offset);

    return {
      total,
      blogs,
    };
  }
}
