import z from 'zod';

export const commentBlogParamsSchema = z.object({
  blogId: z.string('Blog ID is required.').trim(),
});

export const commentBlogBodySchema = z.object({
  content: z.string('Content is required.'),
});

export const commentBlogResponseSchema = z.object({
  id: z.string(),
  content: z.string(),
  userId: z.string(),
  blogId: z.string(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const listBlogCommentsParamsSchema = z.object({
  blogId: z.string('Blog ID is required.').trim(),
});

export const listBlogCommentsResponseSchema = z.array(
  z.object({
    id: z.string(),
    content: z.string(),
    userId: z.string(),
    blogId: z.string(),
    createdAt: z.date(),
    updatedAt: z.date(),
  }),
);

export const deleteCommentParamsSchema = z.object({
  commentId: z.string('Comment ID is required.').trim(),
});

export const deleteCommentResponseSchema = z
  .null()
  .describe('Comment deleted successfully.');
