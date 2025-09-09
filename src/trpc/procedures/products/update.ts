// src/trpc/procedures/products/update.ts
import { storeProcedure } from '../../router';
import { updateProduct as updateProductEffect } from '../../../effects/products';
import { runEffect } from '../../../utils/runEffect';
import { updateProductSchema } from './schemas';

export const updateProduct = storeProcedure
  .input(updateProductSchema)
  .mutation(async ({ input, ctx }) => {
    await runEffect(updateProductEffect({
      id: input.id,
      storeId: (ctx as any).storeId,
      name: input.name,
      description: input.description,
      price: input.price,
    }));
    
    return {
      success: true,
      message: "Product updated successfully",
    };
  });
