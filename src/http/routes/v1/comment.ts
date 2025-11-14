import { commentBlog } from '@/http/controllers/v1/comment/comment-blog';
import { deleteComment } from '@/http/controllers/v1/comment/delete-comment';
import { listBlogComments } from '@/http/controllers/v1/comment/list-blog-comments';
import { authentication } from '@/http/middlewares/authentication';
import { authorization } from '@/http/middlewares/authorization';
import {
  commentBlogBodySchema,
  commentBlogParamsSchema,
  commentBlogResponseSchema,
  deleteCommentParamsSchema,
  deleteCommentResponseSchema,
  listBlogCommentsParamsSchema,
  listBlogCommentsResponseSchema,
} from '@/http/schemas/comment';
import { FastifyInstance } from 'fastify';

export async function commentRoutes(app: FastifyInstance) {
  app.addHook('onRequest', authentication);

  app.post(
    '/blog/:blogId',
    {
      onRequest: [authorization(['admin', 'user'])],
      schema: {
        tags: ['Comment'],
        description: 'Comment a blog',
        params: commentBlogParamsSchema,
        body: commentBlogBodySchema,
        response: {
          201: commentBlogResponseSchema,
        },
      },
    },
    commentBlog,
  );

  app.get(
    '/blog/:blogId',
    {
      onRequest: [authorization(['admin', 'user'])],
      schema: {
        tags: ['Comment'],
        description: 'List comments of a blog',
        params: listBlogCommentsParamsSchema,
        response: {
          200: listBlogCommentsResponseSchema,
        },
      },
    },
    listBlogComments,
  );

  app.delete(
    '/:commentId',
    {
      onRequest: [authorization(['admin', 'user'])],
      schema: {
        tags: ['Comment'],
        description: 'List comments of a blog',
        params: deleteCommentParamsSchema,
        response: {
          204: deleteCommentResponseSchema,
        },
      },
    },
    deleteComment,
  );
}
