import 'dotenv/config';
import z from 'zod';

const envJsonStringArray = z.preprocess(
  (envValue) => {
    if (typeof envValue === 'string' && envValue.length > 0) {
      try {
        return JSON.parse(envValue);
      } catch (error) {
        return { error, message: 'Invalid JSON' };
      }
    }

    if (!envValue) {
      return [];
    }

    return envValue;
  },
  z.array(z.string(), {
    message: 'Value must be a JSON array of strings',
  }),
);

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('production'),
  HOST: z.string().default('0.0.0.0'),
  PORT: z.coerce.number().default(3000),
  DATABASE_URL: z.string(),
  LOG_LEVEL: z
    .enum(['trace', 'debug', 'info', 'warn', 'error', 'fatal'])
    .default('info'),
  CLOSE_WITH_GRACE_DELAY: z.coerce.number().default(1000),
  RATE_LIMIT_MAX_DEFAULT: z.coerce.number().default(100),
  RATE_WINDOW_MS: z.string(),
  WHITELIST_ORIGINS: envJsonStringArray,
  WHITELIST_ADMINS_MAIL: envJsonStringArray,
  DEFAULT_RES_LIMIT: z.coerce.number().default(20),
  DEFAULT_RES_OFFSET: z.coerce.number().default(0),
  JWT_SECRET: z.string(),
  ACCESS_TOKEN_EXPIRY: z.string(),
  REFRESH_TOKEN_EXPIRY: z.string(),
  CLOUDINARY_CLOUD_NAME: z.string(),
  CLOUDINARY_API_KEY: z.string(),
  CLOUDINARY_API_SECRET: z.string(),
  SMTP_HOST: z.string(),
  SMTP_PORT: z.coerce.number(),
  SMTP_USERNAME: z.string(),
  SMTP_PASSWORD: z.string(),
  CLIENT_ORIGIN: z.string().default('http://localhost:3000'),
});

const _env = envSchema.safeParse(process.env);

if (!_env.success) {
  console.error('Invalid environment variables', z.treeifyError(_env.error));

  throw new Error('Invalid environment variables');
}

export const env = _env.data;
