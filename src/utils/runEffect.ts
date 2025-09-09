import { Effect } from "effect";
import { TRPCError } from '@trpc/server';
import { NotFoundError, UnauthorizedError, ValidationError, DatabaseError, BusinessLogicError } from '../effects/errors';
import { DatabaseServiceLive, DatabaseService } from '../services/Database';

// Convert Effect errors to tRPC errors
const effectErrorToTrpcError = (error: unknown): TRPCError => {
  if (error instanceof NotFoundError) {
    return new TRPCError({
      code: 'NOT_FOUND',
      message: error.message,
    });
  }
  if (error instanceof UnauthorizedError) {
    return new TRPCError({
      code: 'UNAUTHORIZED',
      message: error.message,
    });
  }
  if (error instanceof ValidationError) {
    return new TRPCError({
      code: 'BAD_REQUEST',
      message: error.message,
    });
  }
  if (error instanceof DatabaseError) {
    return new TRPCError({
      code: 'INTERNAL_SERVER_ERROR',
      message: error.message,
    });
  }
  if (error instanceof BusinessLogicError) {
    return new TRPCError({
      code: 'BAD_REQUEST',
      message: error.message,
    });
  }
  // Fallback for unknown errors
  return new TRPCError({
    code: 'INTERNAL_SERVER_ERROR',
    message: 'An unexpected error occurred',
  });
};

// Enhanced helper that automatically converts Effect errors to tRPC errors
// Accepts effects that might need DatabaseService and automatically provides it
export const runEffect = <A, E>(
  effect: Effect.Effect<A, E, DatabaseService> | Effect.Effect<A, E, never>
): Promise<A> => {
  const effectWithDatabase = Effect.provide(effect, DatabaseServiceLive);
  
  const effectWithErrorHandling = Effect.mapError(effectWithDatabase, effectErrorToTrpcError);
  
  return Effect.runPromise(effectWithErrorHandling);
};