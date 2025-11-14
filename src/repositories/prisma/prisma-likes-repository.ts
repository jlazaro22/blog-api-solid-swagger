import { prisma } from '@/lib/prisma';
import { Like } from 'generated/prisma/client';
import { ILikesRepository } from '../likes';
import {
  LikeCreateInput,
  LikeUncheckedCreateInput,
} from 'generated/prisma/models';

export class PrismaLikesRepository implements ILikesRepository {
  async findOne(blogId: string, userId: string): Promise<Like | null> {
    const like = await prisma.like.findFirst({
      where: {
        blogId,
        userId,
      },
    });

    return like;
  }

  async create(data: LikeUncheckedCreateInput): Promise<Like> {
    const like = await prisma.like.create({
      data,
    });

    return like;
  }

  async delete(id: string): Promise<void> {
    await prisma.like.delete({
      where: {
        id: id,
      },
    });
  }
}
