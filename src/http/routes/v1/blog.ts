import { createBlog } from '@/http/controllers/v1/blog/create-blog';
import { deleteBlog } from '@/http/controllers/v1/blog/delete-blog';
import { getBlogBySlug } from '@/http/controllers/v1/blog/get-blog-by-slug';
import { listBlogs } from '@/http/controllers/v1/blog/list-blogs';
import { listBlogsByAuthor } from '@/http/controllers/v1/blog/list-blogs-by-author';
import { updateBlog } from '@/http/controllers/v1/blog/update-blog';
import { authentication } from '@/http/middlewares/authentication';
import { authorization } from '@/http/middlewares/authorization';
import {
  createBlogResponseSchema,
  deleteBlogResponseSchema,
  getBlogBySlugParamsSchema,
  getOrUpdateBlogResponseSchema,
  listBlogsByAuthorParamsSchema,
  listBlogsQuerySchema,
  listBlogsResponseSchema,
  updateDeleteBlogParamsSchema,
} from '@/http/schemas/blog';
import { FastifyInstance } from 'fastify';

export async function blogRoutes(app: FastifyInstance) {
  app.addHook('onRequest', authentication);

  app.post(
    '/',
    {
      onRequest: [authorization(['admin'])],
      schema: {
        tags: ['Blog'],
        description: 'Create a new blog',
        consumes: ['multipart/form-data'],
        // body: createBlogBodySchema, // Not working for multipart formData
        response: {
          201: createBlogResponseSchema,
        },
      },
    },
    createBlog,
  );

  app.get(
    '/',
    {
      onRequest: [authorization(['admin', 'user'])],
      schema: {
        tags: ['Blog'],
        description: 'List blogs',
        querystring: listBlogsQuerySchema,
        response: {
          200: listBlogsResponseSchema,
        },
      },
    },
    listBlogs,
  );

  app.get(
    '/user/:authorId',
    {
      onRequest: [authorization(['admin', 'user'])],
      schema: {
        tags: ['Blog'],
        description: 'List blogs by author',
        querystring: listBlogsQuerySchema,
        params: listBlogsByAuthorParamsSchema,
        response: {
          200: listBlogsResponseSchema,
        },
      },
    },
    listBlogsByAuthor,
  );

  app.get(
    '/:slug',
    {
      onRequest: [authorization(['admin', 'user'])],
      schema: {
        tags: ['Blog'],
        description: 'Get blog by slug',
        params: getBlogBySlugParamsSchema,
        response: {
          200: getOrUpdateBlogResponseSchema,
        },
      },
    },
    getBlogBySlug,
  );

  app.put(
    '/:blogId',
    {
      onRequest: [authorization(['admin'])],
      schema: {
        tags: ['Blog'],
        description: 'Update a blog',
        params: updateDeleteBlogParamsSchema,
        // body: updateBlogBodySchema, // Not working for multipart formData
        response: {
          200: getOrUpdateBlogResponseSchema,
        },
      },
    },
    updateBlog,
  );

  app.delete(
    '/:blogId',
    {
      onRequest: [authorization(['admin'])],
      schema: {
        tags: ['Blog'],
        description: 'Delete a blog',
        params: updateDeleteBlogParamsSchema,
        response: {
          200: deleteBlogResponseSchema,
        },
      },
    },
    deleteBlog,
  );
}
