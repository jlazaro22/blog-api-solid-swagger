import { env } from '@/env';
import z from 'zod';

export const createBlogBodySchema = z.object({
  title: z
    .string('Title is required.')
    .trim()
    .max(180, 'Title must be less than 180 characters long'),
  content: z.string('Content is required.'),
  status: z
    .enum(
      ['draft', 'published'],
      'Status must be either "draft" or "published"',
    )
    .optional()
    .default('draft'),
});

export const createBlogResponseSchema = z.object({
  message: z.string(),
  blog: z.object({
    id: z.string(),
    title: z.string(),
    slug: z.string(),
    content: z.string(),
    status: z.string(),
    bannerPublicId: z.string(),
    bannerUrl: z.string(),
    bannerWidth: z.number(),
    bannerHeight: z.number(),
    viewsCount: z.number(),
    likesCount: z.number(),
    commentsCount: z.number(),
    authorId: z.string(),
    createdAt: z.date(),
    updatedAt: z.date(),
  }),
});

export const listBlogsQuerySchema = z.object({
  limit: z.coerce
    .number()
    .int('Limit must be an integer')
    .positive('Limit must be a positive number')
    .min(1, 'Limit must be between 1 and 50')
    .max(50, 'Limit must be between 1 and 50')
    .default(env.DEFAULT_RES_LIMIT)
    .optional(),
  offset: z.coerce
    .number()
    .int('Offset must be an integer')
    .min(0, 'Offset must be greater than or equal to 0')
    .default(env.DEFAULT_RES_OFFSET)
    .optional(),
});

export const listBlogsResponseSchema = z.object({
  limit: z.coerce
    .number()
    .int('Limit must be an integer')
    .positive('Limit must be a positive number')
    .min(1, 'Limit must be between 1 and 50')
    .max(50, 'Limit must be between 1 and 50')
    .default(env.DEFAULT_RES_LIMIT)
    .optional(),
  offset: z.coerce
    .number()
    .int('Offset must be an integer')
    .min(0, 'Offset must be greater than or equal to 0')
    .default(env.DEFAULT_RES_OFFSET)
    .optional(),
  total: z.coerce.number().int('Total must be an integer'),
  blogs: z.array(
    z.object({
      id: z.string(),
      title: z.string(),
      slug: z.string(),
      content: z.string(),
      status: z.string(),
      bannerPublicId: z.string(),
      bannerUrl: z.string(),
      bannerWidth: z.number(),
      bannerHeight: z.number(),
      viewsCount: z.number(),
      likesCount: z.number(),
      commentsCount: z.number(),
      authorId: z.string(),
      createdAt: z.date(),
      updatedAt: z.date(),
    }),
  ),
});

export const listBlogsByAuthorParamsSchema = z.object({
  authorId: z.string('Author ID is required.').trim(),
});

export const getBlogBySlugParamsSchema = z.object({
  slug: z.string('Slug is required').trim(),
});

export const getOrUpdateBlogResponseSchema = z.object({
  id: z.string(),
  title: z.string(),
  slug: z.string(),
  content: z.string(),
  status: z.string(),
  bannerPublicId: z.string(),
  bannerUrl: z.string(),
  bannerWidth: z.number(),
  bannerHeight: z.number(),
  viewsCount: z.number(),
  likesCount: z.number(),
  commentsCount: z.number(),
  authorId: z.string(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const updateDeleteBlogParamsSchema = z.object({
  blogId: z.string('Blog ID is required.').trim(),
});

export const updateBlogBodySchema = z.object({
  title: z
    .string()
    .max(180, 'Title must be less than 180 characters long')
    .optional(),
  content: z.string().optional(),
  status: z
    .enum(
      ['draft', 'published'],
      'Status must be either "draft" or "published"',
    )
    .optional(),
});

export const deleteBlogResponseSchema = z
  .null()
  .describe('Blog deleted successfully.');
