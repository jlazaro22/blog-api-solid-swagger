import fastifyCompress from '@fastify/compress';
import fastifyCookie from '@fastify/cookie';
import fastifyCors from '@fastify/cors';
import fastifyFormbody from '@fastify/formbody';
import fastifyHelmet from '@fastify/helmet';
import fastifyJwt from '@fastify/jwt';
import fastifyMultipart from '@fastify/multipart';
import fastifyRateLimit from '@fastify/rate-limit';
import fastifySwagger from '@fastify/swagger';
import fastify, { FastifyInstance } from 'fastify';
import {
  serializerCompiler,
  validatorCompiler,
  ZodTypeProvider,
} from 'fastify-type-provider-zod';

import fastifySwaggerUi from '@fastify/swagger-ui';
import { v1Routes } from './http/routes/v1';
import { compressOptions } from './lib/compress';
import { corsOptions } from './lib/cors';
import { customErrorHandler, getServerOptions } from './lib/fastify';
import { jwtOptions } from './lib/jwt';
import { multipartOptions } from './lib/multipart';
import { rateLimitDefaultOptions } from './lib/rate-limit';
import { swaggerOptions, swaggerUIOptions } from './lib/swagger';

export const app: FastifyInstance = fastify(
  getServerOptions(),
).withTypeProvider<ZodTypeProvider>();

app.setValidatorCompiler(validatorCompiler);
app.setSerializerCompiler(serializerCompiler);

// *** Plugins ***
await app.register(fastifyCors, corsOptions);
await app.register(fastifyJwt, jwtOptions);
await app.register(fastifySwagger, swaggerOptions);
await app.register(fastifySwaggerUi, swaggerUIOptions);
await app.register(fastifyFormbody);
await app.register(fastifyMultipart, multipartOptions);
await app.register(fastifyCookie);
await app.register(fastifyCompress, compressOptions);
await app.register(fastifyHelmet);
await app.register(fastifyRateLimit, rateLimitDefaultOptions);

// *** Error handling ***
customErrorHandler();

// *** Routes ***
await app.register(v1Routes, { prefix: '/api/v1' });
