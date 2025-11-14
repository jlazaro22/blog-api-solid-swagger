import { FastifyReply, FastifyRequest } from 'fastify';

import { app } from '@/app';
import { listBlogsQuerySchema } from '@/http/schemas/blog';
import { makeListBlogsUseCase } from '@/use-cases/factories/make-list-blogs-use-case';

export async function listBlogs(
  request: FastifyRequest,
  reply: FastifyReply,
): Promise<void> {
  const { sub: userId } = request.user;
  const { limit, offset } = listBlogsQuerySchema.parse(request.query);

  try {
    const listBlogsUseCase = makeListBlogsUseCase();

    const { total, blogs } = await listBlogsUseCase.execute({
      userId,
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
    app.log.error(error, 'Error while fetching blogs.');
    throw error;
  }
}
