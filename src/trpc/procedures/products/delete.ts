// src/trpc/procedures/products/delete.ts
import { storeProcedure } from '../../router';
import { deleteProduct as deleteProductEffect } from '../../../effects/products';
import { runEffect } from '../../../utils/runEffect';
import { deleteProductSchema } from './schemas';

export const deleteProduct = storeProcedure
  .input(deleteProductSchema)
  .mutation(async ({ input, ctx }) => {
    await runEffect(deleteProductEffect({
      id: input.id,
      storeId: (ctx as any).storeId,
    }));
    
    return {
      success: true,
      message: "Product deleted successfully",
    };
  });
