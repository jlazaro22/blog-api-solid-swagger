import { likeBlog } from '@/http/controllers/v1/like/like-blog';
import { unlikeBlog } from '@/http/controllers/v1/like/unlike-blog';
import { authentication } from '@/http/middlewares/authentication';
import { authorization } from '@/http/middlewares/authorization';
import {
  likeBlogResponseSchema,
  likeUnlikeBlogBodySchema,
  likeUnlikeBlogParamsSchema,
  unlikeBlogResponseSchema,
} from '@/http/schemas/like';
import { FastifyInstance } from 'fastify';

export async function likeRoutes(app: FastifyInstance) {
  app.addHook('onRequest', authentication);

  app.post(
    '/blog/:blogId',
    {
      onRequest: [authorization(['admin', 'user'])],
      schema: {
        tags: ['Like'],
        description: 'Like a blog',
        params: likeUnlikeBlogParamsSchema,
        body: likeUnlikeBlogBodySchema,
        response: {
          200: likeBlogResponseSchema,
        },
      },
    },
    likeBlog,
  );

  app.delete(
    '/blog/:blogId',
    {
      onRequest: [authorization(['admin', 'user'])],
      schema: {
        tags: ['Like'],
        description: 'Unlike a blog',
        params: likeUnlikeBlogParamsSchema,
        body: likeUnlikeBlogBodySchema,
        response: {
          204: unlikeBlogResponseSchema,
        },
      },
    },
    unlikeBlog,
  );
}
