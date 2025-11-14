import z from 'zod';

export const registerBodySchema = z.object({
  email: z
    .email('Invalid email address')
    .trim()
    .max(50, 'Email must be less than 50 characters long'),
  password: z
    .string('Password is required.')
    .min(8, 'Password must be at least 8 characters long'),
  role: z.enum(['admin', 'user'], 'Role must be either "admin" or "user"'),
});

export const registerResponseSchema = z.object({
  message: z.string(),
  user: z.object({
    email: z.string(),
    role: z.string(),
  }),
});

export const loginBodySchema = z.object({
  email: z
    .email('Invalid email address')
    .trim()
    .max(50, 'Email must be less than 50 characters long'),
  password: z
    .string('Password is required.')
    .min(8, 'Password must be at least 8 characters long'),
});

export const loginResponseSchema = z.object({
  user: z.object({
    email: z.string(),
    role: z.string(),
  }),
  accessToken: z.string(),
});

export const refreshTokenResponseSchema = z.object({
  accessToken: z.string(),
});

export const forgotPasswordBodySchema = z.object({
  email: z
    .email('Invalid email address')
    .trim()
    .max(50, 'Email must be less than 50 characters long'),
});

export const forgotPasswordResponseSchema = z
  .null()
  .describe('Email was sent successfully.');

export const resetPasswordQuerySchema = z.object({
  token: z.string(),
});

export const resetPasswordBodySchema = z.object({
  password: z
    .string('Password is required.')
    .min(8, 'Password must be at least 8 characters long'),
});

export const resetPasswordResponseSchema = z
  .null()
  .describe('Password was reset successfully.');

export const logoutResponseSchema = z
  .null()
  .describe('User logged out successfully.');
