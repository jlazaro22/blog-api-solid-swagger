import { app } from '@/app';
import {
  commentBlogBodySchema,
  commentBlogParamsSchema,
} from '@/http/schemas/comment';
import { makeCommentBlogUseCase } from '@/use-cases/factories/make-comment-blog-use-case';
import { FastifyReply, FastifyRequest } from 'fastify';

export async function commentBlog(
  request: FastifyRequest,
  reply: FastifyReply,
): Promise<void> {
  const { sub: userId } = request.user;
  const { blogId } = commentBlogParamsSchema.parse(request.params);
  const { content } = commentBlogBodySchema.parse(request.body);

  try {
    const commentBlogUseCase = makeCommentBlogUseCase();

    const { comment } = await commentBlogUseCase.execute({
      userId,
      blogId,
      content,
    });

    return reply.status(201).send(comment);
  } catch (error) {
    app.log.error(error, 'Error adding a comment to a blog.');
    throw error;
  }
}
