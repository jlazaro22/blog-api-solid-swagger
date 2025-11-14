import { IUsersRepository } from '@/repositories/users';
import { User } from 'generated/prisma/client';

interface IListUsersUseCaseRequest {
  limit?: number | undefined;
  offset?: number | undefined;
}

interface IListUserUseCaseResponse {
  total: number;
  users: User[] | null;
}

export class ListUsersUseCase {
  constructor(private usersRepository: IUsersRepository) {}

  async execute({
    limit,
    offset,
  }: IListUsersUseCaseRequest): Promise<IListUserUseCaseResponse> {
    const total = await this.usersRepository.count();
    const users = await this.usersRepository.findAll(limit, offset);

    return {
      total,
      users,
    };
  }
}
