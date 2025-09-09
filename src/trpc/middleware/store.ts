import { TRPCError } from '@trpc/server';
import { Effect, pipe } from "effect";
import { eq, and } from "drizzle-orm";
import { z } from 'zod';
import { initTRPC } from '@trpc/server';
import { Context } from '../context';
import { runEffect } from '../../utils/runEffect';
import { db, stores } from '../../db';
import { NotFoundError, DatabaseError } from '../../effects/errors';

// Create middleware function directly to avoid circular dependency
const t = initTRPC.context<Context>().create();
const middleware = t.middleware;

export const validateStoreOwnership = Effect.fn("validateStoreOwnership")(function* (storeId: string, ownerId: string) {
  yield* Effect.promise(() =>
    db.select()
      .from(stores)
      .where(and(eq(stores.id, storeId), eq(stores.ownerId, ownerId)))
      .limit(1)
  ).pipe(
    Effect.mapError(() => new DatabaseError({
      message: "Failed to validate store ownership",
      operation: "select"
    })),
    Effect.flatMap(result => 
      result.length === 0
        ? Effect.fail(new NotFoundError({
            resource: "Store",
            message: "Store not found or you do not have permission to access it"
          }))
        : Effect.void
    )
  );
});

export const storeInputSchema = z.object({
  storeId: z.string().min(1, 'Store ID is required'),
});

// Store middleware - validates that user owns the store
// Extracts storeId from headers (X-Store-ID) or falls back to input
export const storeMiddleware = middleware<{
  ctx: { 
    user: { id: string; email: string; createdAt: Date };
    storeId: string;
  };
}>(async ({ ctx, input, next }) => {
  
  // Try to get storeId from headers first (X-Store-ID), then fall back to input
  let storeId = ctx.req.headers['x-store-id'] as string;
  
  if (!storeId && input && typeof input === 'object') {
    storeId = (input as any)?.storeId;
  }
  
  if (!storeId) {
    throw new TRPCError({
      code: 'BAD_REQUEST',
      message: 'Store ID is required. Provide it via X-Store-ID header or in request body.',
    });
  }

  // Validate store ownership
  await runEffect(validateStoreOwnership(storeId, ctx.user!.id));

  return next({
    ctx: {
      ...ctx,
      storeId,
    },
  });
});
