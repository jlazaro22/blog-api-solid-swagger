import z from 'zod';

export const healthcheckResponse = z.object({
  message: z.string(),
  status: z.string(),
  version: z.string(),
  docs: z.url(),
  timestamp: z.string(),
});
