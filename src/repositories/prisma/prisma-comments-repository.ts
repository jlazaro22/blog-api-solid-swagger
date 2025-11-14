import { prisma } from '@/lib/prisma';
import { Comment } from 'generated/prisma/client';
import { CommentUncheckedCreateInput } from 'generated/prisma/models';
import { ICommentsRepository } from '../comments';

export class PrismaCommentsRepository implements ICommentsRepository {
  async findAllByBlogId(blogId: string): Promise<Comment[] | null> {
    const comments = await prisma.comment.findMany({
      where: {
        blogId,
      },
    });

    return comments;
  }

  async findById(id: string): Promise<Comment | null> {
    const comment = await prisma.comment.findUnique({
      where: {
        id,
      },
    });

    return comment;
  }

  async create(data: CommentUncheckedCreateInput): Promise<Comment> {
    const comment = await prisma.comment.create({
      data,
    });

    return comment;
  }

  async delete(id: string): Promise<void> {
    await prisma.comment.delete({
      where: {
        id,
      },
    });
  }
}
