import { prisma } from '@/lib/prisma';
import { User } from 'generated/prisma/client';
import { UserCreateInput } from 'generated/prisma/models';
import { IUsersRepository } from '../users';

export class PrismaUsersRepository implements IUsersRepository {
  async findById(id: string): Promise<User | null> {
    const user = await prisma.user.findUnique({
      where: {
        id,
      },
    });

    return user;
  }

  async findByEmail(email: string): Promise<User | null> {
    const user = await prisma.user.findUnique({
      where: {
        email,
      },
    });

    return user;
  }

  async findAll(limit: number, offset: number): Promise<User[] | null> {
    const users = await prisma.user.findMany({
      take: limit,
      skip: offset,
    });

    return users;
  }

  async count(): Promise<number> {
    return prisma.user.count();
  }

  async create(data: UserCreateInput): Promise<User> {
    const user = await prisma.user.create({
      data,
    });

    return user;
  }

  async save(data: User): Promise<User> {
    const user = await prisma.user.update({
      where: {
        id: data.id,
      },
      data,
    });

    return user;
  }

  async delete(id: string): Promise<void> {
    await prisma.user.delete({
      where: {
        id,
      },
    });
  }
}
