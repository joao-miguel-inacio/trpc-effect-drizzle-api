import express from 'express';
import cors from 'cors';
import { createExpressMiddleware } from '@trpc/server/adapters/express';
import { appRouter } from './trpc/appRouter';
import { createContext } from './trpc/context';
import { auth } from './lib/auth';
import { toNodeHandler } from 'better-auth/node';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Basic route
app.get('/', (req, res) => {
  res.json({
    message: 'Learning API - tRPC + Better Auth',
    status: 'running',
    endpoints: {
      health: '/health',
      auth: '/api/auth/* (Better Auth - sign up, sign in, sign out)',
      trpc: '/api/trpc/* (tRPC - get profile)',
    },
    availableProcedures: {
      'getUserDetails': 'GET - Get current user (tRPC, protected)',
      'stores.create': 'POST - Create a new store (tRPC, protected)',
      'stores.update': 'POST - Update a store (tRPC, storeProcedure + X-Store-ID header)',
      'stores.delete': 'POST - Delete a store (tRPC, storeProcedure + X-Store-ID header)',
      'products.create': 'POST - Create a product in store (tRPC, store ownership)',
      'products.getProducts': 'GET - Get products in store (tRPC, store ownership)',
      'products.update': 'POST - Update a product (tRPC, store ownership)',
      'products.delete': 'POST - Delete a product (tRPC, store ownership)',
    },
    betterAuthEndpoints: {
      'sign-up': 'POST /api/auth/sign-up/email',
      'sign-in': 'POST /api/auth/sign-in/email', 
      'sign-out': 'POST /api/auth/sign-out',
      'session': 'GET /api/auth/session',
    }
  });
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Better Auth handler - mount at /api/auth/*
app.use('/api/auth', toNodeHandler(auth));

// tRPC middleware
app.use(
  '/api/trpc',
  createExpressMiddleware({
    router: appRouter,
    createContext,
    onError: ({ path, error, input, type, ctx }) => {
      console.error(`❌ tRPC Error on '${path}':`, {
        error: error.message,
        code: error.code,
        input,
        type,
        user: ctx?.user?.email || 'anonymous'
      });
    },
  })
);

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📖 API: http://localhost:${PORT}/`);
  console.log(`🔍 Health: http://localhost:${PORT}/health`);
  console.log(`🔐 Auth: http://localhost:${PORT}/api/auth/*`);
});

export default app;