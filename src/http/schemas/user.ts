import { env } from '@/env';
import z from 'zod';

export const getOrUpdateCurrentUserResponseSchema = z.object({
  id: z.string(),
  email: z.string(),
  role: z.string(),
  firstName: z.string().nullable(),
  lastName: z.string().nullable(),
  website: z.string().nullable(),
  facebook: z.string().nullable(),
  instagram: z.string().nullable(),
  x: z.string().nullable(),
  youtube: z.string().nullable(),
  linkedin: z.string().nullable(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const updateCurrentUserBodySchema = z.object({
  email: z
    .email('Invalid email address')
    .trim()
    .max(50, 'Email must be less than 50 characters long')
    .optional(),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters long')
    .optional(),
  firstName: z
    .string()
    .trim()
    .max(20, 'First name must be less than 20 characters long')
    .optional(),
  lastName: z
    .string()
    .trim()
    .max(20, 'Last name must be less than 20 characters long')
    .optional(),
  website: z.url('Invalid URL').optional(),
  facebook: z.url('Invalid URL').optional(),
  instagram: z.url('Invalid URL').optional(),
  x: z.url('Invalid URL').optional(),
  youtube: z.url('Invalid URL').optional(),
  linkedin: z.url('Invalid URL').optional(),
});

export const deleteUserResponseSchema = z
  .null()
  .describe('User deleted successfully.');

export const listUsersQuerySchema = z.object({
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

export const listUsersResponseSchema = z.object({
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
  users: z
    .array(
      z.object({
        id: z.string(),
        email: z.string(),
        role: z.string(),
        firstName: z.string().nullable(),
        lastName: z.string().nullable(),
        website: z.string().nullable(),
        facebook: z.string().nullable(),
        instagram: z.string().nullable(),
        x: z.string().nullable(),
        youtube: z.string().nullable(),
        linkedin: z.string().nullable(),
        createdAt: z.date(),
        updatedAt: z.date(),
      }),
    )
    .nullable(),
});

export const getOrDeleteUserByIdParamsSchema = z.object({
  userId: z.string('User ID is required.').trim(),
});

export const getUserByIdResponseSchema = z.object({
  id: z.string(),
  email: z.string(),
  role: z.string(),
  firstName: z.string().nullable(),
  lastName: z.string().nullable(),
  website: z.string().nullable(),
  facebook: z.string().nullable(),
  instagram: z.string().nullable(),
  x: z.string().nullable(),
  youtube: z.string().nullable(),
  linkedin: z.string().nullable(),
  createdAt: z.date(),
  updatedAt: z.date(),
});
