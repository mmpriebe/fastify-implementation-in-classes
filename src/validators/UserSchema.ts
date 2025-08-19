import { z } from 'zod';

export const createUserSchema = z.object({
  name: z.string().min(3, 'Nome deve ter pelo menos 2 caracteres'),
});

export const userIdParamSchema = z.object({
  id: z.uuid()
})

export const userQuerySchema = z.object({
  search: z.string().optional()
})

export const userListResponseSchema = z.object({
  id: z.string(),
  name: z.string(),
});

export type CreateUserInput = z.infer<typeof createUserSchema>;
export type UserIdParamInput = z.infer<typeof userIdParamSchema>;
export type UserQueryInput = z.infer<typeof userQuerySchema>;