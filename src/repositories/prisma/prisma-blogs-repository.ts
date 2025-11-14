import { prisma } from '@/lib/prisma';
import { Blog } from 'generated/prisma/client';
import { BlogUncheckedCreateInput } from 'generated/prisma/models';
import { IBlogsRepository, IQueryType } from '../blogs';

export class PrismaBlogsRepository implements IBlogsRepository {
  async findAll(
    query: IQueryType,
    limit: number,
    offset: number,
  ): Promise<Blog[] | null> {
    const blogs = await prisma.blog.findMany({
      where: {
        ...(query.status ? { status: query.status } : {}),
      },
      take: limit,
      skip: offset,
    });

    return blogs;
  }

  async count(query: IQueryType): Promise<number> {
    const count = await prisma.blog.count({
      where: {
        ...(query.status ? { status: query.status } : {}),
      },
    });

    return count;
  }

  async findAllByAuthor(
    authorId: string,
    query: IQueryType,
    limit: number,
    offset: number,
  ): Promise<Blog[] | null> {
    const blogs = await prisma.blog.findMany({
      where: {
        authorId,
        ...(query.status ? { status: query.status } : {}),
      },
      take: limit,
      skip: offset,
    });

    return blogs;
  }

  async countByAuthor(authorId: string, query: IQueryType): Promise<number> {
    const count = await prisma.blog.count({
      where: {
        authorId,
        ...(query.status ? { status: query.status } : {}),
      },
    });

    return count;
  }

  async findBySlug(slug: string): Promise<Blog | null> {
    const blog = await prisma.blog.findUnique({
      where: {
        slug,
      },
    });

    return blog;
  }

  async findById(id: string): Promise<Blog | null> {
    const blog = await prisma.blog.findUnique({
      where: {
        id,
      },
    });

    return blog;
  }

  async findAllByUserId(userId: string): Promise<Blog[] | null> {
    const blogs = await prisma.blog.findMany({
      where: {
        authorId: userId,
      },
    });

    return blogs;
  }

  async create(data: BlogUncheckedCreateInput): Promise<Blog> {
    const blog = await prisma.blog.create({
      data,
    });

    return blog;
  }

  async save(data: Blog): Promise<Blog> {
    const blog = await prisma.blog.update({
      where: {
        id: data.id,
      },
      data,
    });

    return blog;
  }

  async delete(id: string): Promise<void> {
    await prisma.blog.delete({
      where: {
        id,
      },
    });
  }

  async deleteAllByUserId(userId: string): Promise<void> {
    await prisma.blog.deleteMany({
      where: {
        authorId: userId,
      },
    });
  }
}
