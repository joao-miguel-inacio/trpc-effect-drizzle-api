// src/trpc/procedures/products/create.ts
import { storeProcedure } from '../../router';
import { createProduct as createProductEffect } from '../../../effects/products';
import { runEffect } from '../../../utils/runEffect';
import { createProductSchema } from './schemas';

export const createProduct = storeProcedure
  .input(createProductSchema)
  .mutation(async ({ input, ctx }) => {
    await runEffect(createProductEffect({
      name: input.name,
      description: input.description,
      price: input.price,
      storeId: (ctx as any).storeId,
    }));
    
    return {
      success: true,
      message: "Product created successfully",
    };
  });
