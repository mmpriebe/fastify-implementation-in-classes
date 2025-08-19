import { z } from "zod";

export const loginBodySchema = z.object({
  email: z.email(),
  password: z.string().min(6),
});

export const loginResponseSchema = z.object({
  token: z.string(),
});

export const loginErrorResponseSchema = z.object({
  message: z.string(),
});

export type LoginBodySchema = z.infer<typeof loginBodySchema>;