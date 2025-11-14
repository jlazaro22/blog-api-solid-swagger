import { FastifyReply, FastifyRequest } from 'fastify';

import { app } from '@/app';
import { getBlogBySlugParamsSchema } from '@/http/schemas/blog';
import { makeGetBlogBySlugUseCase } from '@/use-cases/factories/make-get-blog-by-slug-use-case';

export async function getBlogBySlug(
  request: FastifyRequest,
  reply: FastifyReply,
): Promise<void> {
  const { sub: userId } = request.user;
  const { slug } = getBlogBySlugParamsSchema.parse(request.params);

  try {
    const getBlogBySlugUseCase = makeGetBlogBySlugUseCase();

    const { blog } = await getBlogBySlugUseCase.execute({
      userId,
      slug,
    });

    return reply.code(200).send(blog);
  } catch (error) {
    app.log.error(error, 'Error while fetching blog by slug.');
    throw error;
  }
}
