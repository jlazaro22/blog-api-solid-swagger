import { FastifyReply, FastifyRequest } from 'fastify';

import { app } from '@/app';
import {
  listBlogsByAuthorParamsSchema,
  listBlogsQuerySchema,
} from '@/http/schemas/blog';
import { makeListBlogsByAuthorUseCase } from '@/use-cases/factories/make-list-blogs-by-author-use-case';

export async function listBlogsByAuthor(
  request: FastifyRequest,
  reply: FastifyReply,
): Promise<void> {
  const { sub: userId } = request.user;
  const { authorId } = listBlogsByAuthorParamsSchema.parse(request.params);
  const { limit, offset } = listBlogsQuerySchema.parse(request.query);

  try {
    const listBlogsByAuthorUseCase = makeListBlogsByAuthorUseCase();

    const { total, blogs } = await listBlogsByAuthorUseCase.execute({
      userId,
      authorId,
      limit,
      offset,
    });

    return reply.code(200).send({
      limit,
      offset,
      total,
      blogs,
    });
  } catch (error) {
    app.log.error(error, 'Error while fetching blogs by user.');
    throw error;
  }
}
