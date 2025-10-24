import { SwaggerOptions } from '@fastify/swagger';
import { FastifySwaggerUiOptions } from '@fastify/swagger-ui';
import { jsonSchemaTransform } from 'fastify-type-provider-zod';
import { SwaggerTheme, SwaggerThemeNameEnum } from 'swagger-themes';

const theme = new SwaggerTheme();
const content = theme.getBuffer(SwaggerThemeNameEnum.DARK);

export const swaggerOptions: SwaggerOptions = {
  openapi: {
    info: {
      title: 'Blog API',
      description: 'Blog API Documentation',
      version: '0.1.0',
    },
  },
  transform: jsonSchemaTransform,
};

export const swaggerUIOptions: FastifySwaggerUiOptions = {
  routePrefix: '/api/v1/docs',
  theme: {
    css: [{ filename: 'theme.css', content }],
  },
  uiConfig: {
    syntaxHighlight: {
      activate: true,
      theme: 'tomorrow-night',
    },
  },
};
