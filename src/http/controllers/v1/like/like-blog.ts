import { app } from '@/app';
import {
  likeUnlikeBlogBodySchema,
  likeUnlikeBlogParamsSchema,
} from '@/http/schemas/like';
import { makeLikeBlogUseCase } from '@/use-cases/factories/make-like-blog-use-case';
import { FastifyReply, FastifyRequest } from 'fastify';

export async function likeBlog(
  request: FastifyRequest,
  reply: FastifyReply,
): Promise<void> {
  const { blogId } = likeUnlikeBlogParamsSchema.parse(request.params);
  const { userId } = likeUnlikeBlogBodySchema.parse(request.body);

  try {
    const likeBlogUseCase = makeLikeBlogUseCase();

    const { likesCount } = await likeBlogUseCase.execute({
      userId,
      blogId,
    });

    return reply.status(200).send({ likesCount });
  } catch (error) {
    app.log.error(error, 'Error while liking the blog.');
    throw error;
  }
}
