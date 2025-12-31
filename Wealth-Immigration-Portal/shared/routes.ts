import { z } from 'zod';
import { insertJobSchema, jobs, insertSocialMediaSchema, socialMedia } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  jobs: {
    list: {
      method: 'GET' as const,
      path: '/api/jobs',
      responses: {
        200: z.array(z.custom<typeof jobs.$inferSelect>()),
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/jobs',
      input: insertJobSchema,
      responses: {
        201: z.custom<typeof jobs.$inferSelect>(),
        400: errorSchemas.validation,
        401: z.object({ message: z.string() }),
      },
    },
    delete: {
      method: 'DELETE' as const,
      path: '/api/jobs/:id',
      responses: {
        204: z.void(),
        404: errorSchemas.notFound,
        401: z.object({ message: z.string() }),
      },
    },
  },
  socialMedia: {
    list: {
      method: 'GET' as const,
      path: '/api/social-media',
      responses: {
        200: z.array(z.custom<typeof socialMedia.$inferSelect>()),
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/social-media',
      input: insertSocialMediaSchema,
      responses: {
        201: z.custom<typeof socialMedia.$inferSelect>(),
        400: errorSchemas.validation,
        401: z.object({ message: z.string() }),
      },
    },
    delete: {
      method: 'DELETE' as const,
      path: '/api/social-media/:id',
      responses: {
        204: z.void(),
        404: errorSchemas.notFound,
        401: z.object({ message: z.string() }),
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

export type JobInput = z.infer<typeof api.jobs.create.input>;
export type JobResponse = z.infer<typeof api.jobs.create.responses[201]>;
export type JobsListResponse = z.infer<typeof api.jobs.list.responses[200]>;
export type SocialMediaInput = z.infer<typeof api.socialMedia.create.input>;
export type SocialMediaResponse = z.infer<typeof api.socialMedia.create.responses[201]>;
export type SocialMediaListResponse = z.infer<typeof api.socialMedia.list.responses[200]>;
