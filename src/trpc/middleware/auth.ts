import { TRPCError } from '@trpc/server';
import { initTRPC } from '@trpc/server';
import { Context } from '../context';
import { auth } from '../../lib/auth';
import { Effect } from 'effect/index';
import { runEffect } from '../../utils/runEffect';

// Create middleware function directly to avoid circular dependency
const t = initTRPC.context<Context>().create();
const middleware = t.middleware;

// Auth middleware - validates that user is logged in
export const authMiddleware = middleware<{
  ctx: { user: { id: string; email: string; createdAt: Date } }
}>(async ({ ctx, next }) => {
  try {

    const session = await auth.api.getSession({
      headers: new Headers(Object.entries(ctx.req.headers as Record<string, string>)),
      query: { disableCookieCache: true },
    });
    
    if (!session?.user) {
      throw new TRPCError({
        code: 'UNAUTHORIZED',
        message: 'You must be logged in to access this resource',
      });
    }
    
    const user = {
      id: session.user.id,
      email: session.user.email,
      createdAt: session.user.createdAt,
    };
    
    return next({
      ctx: {
        ...ctx,
        user,
      },
    });
  } catch (error) {
    if (error instanceof TRPCError) {
      throw error;
    }
    throw new TRPCError({
      code: 'UNAUTHORIZED',
      message: 'Authentication failed',
    });
  }
});
