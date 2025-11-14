import { ajvFilePlugin } from '@fastify/multipart';
import { FastifyReply, FastifyRequest, FastifyServerOptions } from 'fastify';
import {
  hasZodFastifySchemaValidationErrors,
  isResponseSerializationError,
} from 'fastify-type-provider-zod';
import z, { ZodError } from 'zod';

import { app } from '@/app';
import { env } from '@/env';
import { CustomError } from '@/use-cases/errors/custom-error';
import rateLimitRoute from './rate-limit';

export function getServerOptions(): FastifyServerOptions {
  let serverOptions: FastifyServerOptions = {};

  if (process.stdout.isTTY) {
    serverOptions = {
      logger: {
        enabled: env.NODE_ENV === 'development',
        transport: {
          target: 'pino-pretty',
          options: {
            translateTime: 'dd-mm-yyyy HH:MM:ss',
            colorize: true,
            ignore: 'pid,hostname',
          },
        },
      },
    };
  } else {
    serverOptions = { logger: { level: env.LOG_LEVEL ?? 'silent' } };
  }

  return serverOptions;
}

export function customErrorHandler() {
  app.setErrorHandler((error, request, reply) => {
    if (error.statusCode === 429) {
      error.message =
        'You have sent too many requests in a short period, please try again later.';

      return reply.code(429).send({ message: error.message });
    }

    if (error instanceof ZodError) {
      return reply
        .status(400)
        .send({ message: 'Validation error', issues: z.treeifyError(error) });
    }

    if (error instanceof CustomError) {
      const { httpCode, code, message } = error.getResponse();

      return reply.code(httpCode).send({ code, message });
    }

    if (hasZodFastifySchemaValidationErrors(error)) {
      return reply.code(400).send({
        error: 'Request Validation Error',
        message: "Request doesn't match the schema",
        statusCode: 400,
        details: {
          issues: error.validation,
          method: request.method,
          url: request.url,
          query: request.query,
          params: request.params,
        },
      });
    }

    if (isResponseSerializationError(error)) {
      return reply.code(500).send({
        error: 'Internal Server Error',
        message: "Response doesn't match the schema",
        statusCode: 500,
        details: {
          issues: error.cause.issues,
          method: error.method,
          url: error.url,
          query: request.query,
          params: request.params,
        },
      });
    }

    if (env.NODE_ENV !== 'production') {
      app.log.error(
        {
          error,
          request: {
            method: request.method,
            url: request.url,
            query: request.query,
            params: request.params,
          },
        },
        'Unhandled error occurred',
      );
    } else {
      // send error to external tool DataDog/New Relic/Sentry
    }

    return reply.status(500).send({ message: 'Internal server error' });
  });

  // An attacker could search for valid URLs if the 404 error handling is not rate limited
  app.setNotFoundHandler(
    { preHandler: app.rateLimit(rateLimitRoute('notFound')) },
    (request: FastifyRequest, reply: FastifyReply) => {
      request.log.warn(
        {
          request: {
            method: request.method,
            url: request.url,
            query: request.query,
            params: request.params,
          },
        },
        'Resource not found',
      );

      return reply.code(404).send({ message: 'Not Found' });
    },
  );
}
