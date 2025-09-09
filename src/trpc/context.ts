// src/trpc/context.ts
import { CreateExpressContextOptions } from '@trpc/server/adapters/express';

export interface Context {
  user: {
    id: string;
    email: string;
    createdAt: Date;
  } | null;
  req: CreateExpressContextOptions['req'];
  res: CreateExpressContextOptions['res'];
}

export const createContext = async ({ req, res }: CreateExpressContextOptions): Promise<Context> => {
  console.log(`🔍 Creating context for ${req.method} ${req.url}`, {
    userAgent: req.headers['user-agent']?.substring(0, 50)
  });

  // Auth is handled by middleware, context just provides req/res
  return {
    user: null, // Will be set by auth middleware for protected procedures
    req,
    res
  };
};