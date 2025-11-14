import { app } from '@/app';
import { deleteCommentParamsSchema } from '@/http/schemas/comment';
import { makeDeleteCommentUseCase } from '@/use-cases/factories/make-delete-comment-use-case';
import { FastifyReply, FastifyRequest } from 'fastify';

export async function deleteComment(
  request: FastifyRequest,
  reply: FastifyReply,
): Promise<void> {
  const { sub: currentUserId } = request.user;
  const { commentId } = deleteCommentParamsSchema.parse(request.params);

  try {
    const deleteCommentUseCase = makeDeleteCommentUseCase();

    await deleteCommentUseCase.execute({
      currentUserId,
      commentId,
    });

    reply.code(204);
  } catch (error) {
    app.log.error(error, 'Error deleting comment.');
    throw error;
  }
}
