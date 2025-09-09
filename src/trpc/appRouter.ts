// src/trpc/appRouter.ts
import { router } from './router';
import { storeProcedures, productProcedures } from './procedures';

// Main app router - only tRPC-specific features
export const appRouter = router({
  stores: router({
    create: storeProcedures.createStore,
    update: storeProcedures.updateStore,
    delete: storeProcedures.deleteStore,
  }),
  products: router({
    create: productProcedures.createProduct,
    getProducts: productProcedures.getProducts,
    update: productProcedures.updateProduct,
    delete: productProcedures.deleteProduct,
  }),
});

export type AppRouter = typeof appRouter;
