import { app } from '@/app';
import {
  updateBlogBodySchema,
  updateDeleteBlogParamsSchema,
} from '@/http/schemas/blog';
import { parseMultipart } from '@/lib/multipart';
import { makeUpdateBlogUseCase } from '@/use-cases/factories/make-update-blog-use-case';
import { FastifyReply, FastifyRequest } from 'fastify';

export async function updateBlog(
  request: FastifyRequest,
  reply: FastifyReply,
): Promise<void> {
  const { sub: userId } = request.user;
  const { blogId } = updateDeleteBlogParamsSchema.parse(request.params);
  const fieldParts = request.parts();

  try {
    const { fields, fileBuffer } = await parseMultipart('put', fieldParts);
    const { title, content, status } = updateBlogBodySchema.parse(fields);

    const updateBlogUseCase = makeUpdateBlogUseCase();

    const { blog } = await updateBlogUseCase.execute({
      userId,
      blogId,
      fileBuffer,
      title,
      content,
      status,
    });

    return reply.status(200).send(blog);
  } catch (error) {
    app.log.error(error, 'Error while updating blog.');
    throw error;
  }
}
