// src/trpc/router.ts
import { initTRPC } from '@trpc/server';
import { Context } from './context';
import { authMiddleware, storeMiddleware } from './middleware';

// Initialize tRPC
const t = initTRPC.context<Context>().create();

// Base router and procedure helpers
export const router = t.router;
export const middleware = t.middleware;

// Public procedure (no authentication required)
export const publicProcedure = t.procedure;

export const protectedProcedure = t.procedure.use(authMiddleware);

export const storeProcedure = protectedProcedure.use(storeMiddleware);