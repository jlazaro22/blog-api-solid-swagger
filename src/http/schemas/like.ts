import z from 'zod';

export const likeUnlikeBlogParamsSchema = z.object({
  blogId: z.string('Blog ID is required.').trim(),
});

export const likeUnlikeBlogBodySchema = z.object({
  userId: z.string('User ID is required.').trim(),
});

export const likeBlogResponseSchema = z.object({
  likesCount: z.number(),
});

export const unlikeBlogResponseSchema = z
  .null()
  .describe('Blog disliked successfully.');
