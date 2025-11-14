import { FastifyReply, FastifyRequest } from 'fastify';

import { app } from '@/app';
import { listBlogCommentsParamsSchema } from '@/http/schemas/comment';
import { makeListBlogCommentsUseCase } from '@/use-cases/factories/make-list-blog-comments';

export async function listBlogComments(
  request: FastifyRequest,
  reply: FastifyReply,
): Promise<void> {
  const { blogId } = listBlogCommentsParamsSchema.parse(request.params);

  try {
    const listBlogCommentsUseCase = makeListBlogCommentsUseCase();

    const { comments } = await listBlogCommentsUseCase.execute({ blogId });

    return reply.status(200).send(comments);
  } catch (error) {
    app.log.error(error, 'Error retrieving blog comments.');
    throw error;
  }
}
