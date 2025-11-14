import { FastifyInstance } from 'fastify';

import {
  forgotPasswordBodySchema,
  forgotPasswordResponseSchema,
  loginBodySchema,
  loginResponseSchema,
  refreshTokenResponseSchema,
  registerBodySchema,
  registerResponseSchema,
  resetPasswordBodySchema,
  resetPasswordQuerySchema,
  resetPasswordResponseSchema,
} from '@/http/schemas/auth';
import { register } from '@/http/controllers/v1/auth/register';
import rateLimitRoute from '@/lib/rate-limit';
import { login } from '@/http/controllers/v1/auth/login';
import { refreshToken } from '@/http/controllers/v1/auth/refresh-token';
import { forgotPassword } from '@/http/controllers/v1/auth/forgotPassword';
import { resetPassword } from '@/http/controllers/v1/auth/resetPassword';
import { authentication } from '@/http/middlewares/authentication';
import { logout } from '@/http/controllers/v1/auth/logout';

export async function authRoutes(app: FastifyInstance) {
  app.post(
    '/register',
    {
      schema: {
        tags: ['Auth'],
        description: 'Register a new user',
        body: registerBodySchema,
        response: {
          201: registerResponseSchema,
        },
      },
    },
    register,
  );

  app.post(
    '/login',
    {
      config: { rateLimit: rateLimitRoute('auth') },
      schema: {
        tags: ['Auth'],
        description: 'User login',
        body: loginBodySchema,
        response: {
          201: loginResponseSchema,
        },
      },
    },
    login,
  );

  app.post(
    '/refresh-token',
    {
      schema: {
        tags: ['Auth'],
        description: 'Refresh access token',
        response: {
          200: refreshTokenResponseSchema,
        },
      },
    },
    refreshToken,
  );

  app.post(
    '/forgot-password',
    {
      schema: {
        tags: ['Auth'],
        description: 'Forgot password',
        body: forgotPasswordBodySchema,
        response: {
          204: forgotPasswordResponseSchema,
        },
      },
    },
    forgotPassword,
  );

  app.post(
    '/reset-password',
    {
      config: { rateLimit: rateLimitRoute('passReset') },
      schema: {
        tags: ['Auth'],
        description: 'Reset password',
        querystring: resetPasswordQuerySchema,
        body: resetPasswordBodySchema,
        response: {
          204: resetPasswordResponseSchema,
        },
      },
    },
    resetPassword,
  );

  app.delete(
    '/logout',
    {
      onRequest: [authentication],
      schema: {
        tags: ['Auth'],
        description: 'User logout',
        response: {
          204: resetPasswordResponseSchema,
        },
      },
    },
    logout,
  );
}
