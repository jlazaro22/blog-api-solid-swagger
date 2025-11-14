import { Blog } from 'generated/prisma/client';
import { BlogUncheckedCreateInput } from 'generated/prisma/models';

export interface IQueryType {
  status?: 'draft' | 'published';
}

export interface IBlogsRepository {
  findAll(
    query: IQueryType,
    limit?: number,
    offset?: number,
  ): Promise<Blog[] | null>;

  count(query: IQueryType): Promise<number>;

  findAllByAuthor(
    authorId: string,
    query: IQueryType,
    limit?: number,
    offset?: number,
  ): Promise<Blog[] | null>;

  countByAuthor(authorId: string, query: IQueryType): Promise<number>;

  findBySlug(slug: string): Promise<Blog | null>;

  findById(id: string): Promise<Blog | null>;

  findAllByUserId(userId: string): Promise<Blog[] | null>;

  create(data: BlogUncheckedCreateInput): Promise<Blog>;

  save(data: Blog): Promise<Blog>;

  delete(id: string): Promise<void>;

  deleteAllByUserId(userId: string): Promise<void>;
}
