import { env } from '@/env';
import { RateLimitPluginOptions } from '@fastify/rate-limit';

type RateLimitType = 'basic' | 'auth' | 'passReset' | 'notFound';

export const rateLimitDefaultOptions: RateLimitPluginOptions = {
  max: env.RATE_LIMIT_MAX_DEFAULT,
  timeWindow: env.RATE_WINDOW_MS,
};

const rateLimitRouteOptions = new Map<string, RateLimitPluginOptions>([
  [
    'basic',
    {
      ...rateLimitDefaultOptions,
    },
  ],
  [
    'auth',
    {
      ...rateLimitDefaultOptions,
      max: 10,
    },
  ],
  [
    'passReset',
    {
      ...rateLimitDefaultOptions,
      max: 3,
    },
  ],
  [
    'notFound',
    {
      ...rateLimitDefaultOptions,
      max: 3,
    },
  ],
]);

export default function rateLimitRoute(type: RateLimitType) {
  return rateLimitRouteOptions.get(type) as RateLimitPluginOptions;
}
