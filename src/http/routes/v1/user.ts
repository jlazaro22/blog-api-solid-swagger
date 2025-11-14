import { FastifyInstance } from 'fastify';

import { deleteCurrentUser } from '@/http/controllers/v1/user/delete-current-user';
import { deleteUserById } from '@/http/controllers/v1/user/delete-user-by-id';
import { getCurrentUSer } from '@/http/controllers/v1/user/get-current-user';
import { getUserById } from '@/http/controllers/v1/user/get-user-by-id';
import { listUsers } from '@/http/controllers/v1/user/list-users';
import { updateCurrentUser } from '@/http/controllers/v1/user/update-current-user';
import { authentication } from '@/http/middlewares/authentication';
import { authorization } from '@/http/middlewares/authorization';
import {
  deleteUserResponseSchema,
  getOrDeleteUserByIdParamsSchema,
  getOrUpdateCurrentUserResponseSchema,
  getUserByIdResponseSchema,
  listUsersQuerySchema,
  listUsersResponseSchema,
  updateCurrentUserBodySchema,
} from '@/http/schemas/user';

export async function userRoutes(app: FastifyInstance) {
  app.addHook('onRequest', authentication);

  app.get(
    '/current',
    {
      onRequest: [authorization(['admin', 'user'])],
      schema: {
        tags: ['User'],
        description: 'Get current user',
        response: {
          200: getOrUpdateCurrentUserResponseSchema,
        },
      },
    },
    getCurrentUSer,
  );

  app.put(
    '/current',
    {
      onRequest: [authorization(['admin', 'user'])],
      schema: {
        tags: ['User'],
        description: 'Update current user',
        body: updateCurrentUserBodySchema,
        response: {
          200: getOrUpdateCurrentUserResponseSchema,
        },
      },
    },
    updateCurrentUser,
  );

  app.delete(
    '/current',
    {
      onRequest: [authorization(['admin', 'user'])],
      schema: {
        tags: ['User'],
        description: 'Delete current user',
        response: {
          204: deleteUserResponseSchema,
        },
      },
    },
    deleteCurrentUser,
  );

  app.get(
    '/',
    {
      onRequest: [authorization(['admin'])],
      schema: {
        tags: ['User'],
        description: 'List users',
        querystring: listUsersQuerySchema,
        response: { 200: listUsersResponseSchema },
      },
    },
    listUsers,
  );

  app.get(
    '/:userId',
    {
      onRequest: [authorization(['admin'])],
      schema: {
        tags: ['User'],
        description: 'Get user by id',
        params: getOrDeleteUserByIdParamsSchema,
        response: {
          200: getUserByIdResponseSchema,
        },
      },
    },
    getUserById,
  );

  app.delete(
    '/:userId',
    {
      onRequest: [authorization(['admin'])],
      schema: {
        tags: ['User'],
        description: 'Delete user by id',
        params: getOrDeleteUserByIdParamsSchema,
        response: {
          204: deleteUserResponseSchema,
        },
      },
    },
    deleteUserById,
  );
}
