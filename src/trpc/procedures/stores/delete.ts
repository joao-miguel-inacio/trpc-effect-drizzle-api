// src/trpc/procedures/stores/delete.ts
import { storeProcedure } from '../../router';
import { deleteStore as deleteStoreEffect } from '../../../effects/stores';
import { runEffect } from '../../../utils/runEffect';
import { z } from 'zod';

// Delete schema - no input needed since storeId comes from middleware
const deleteStoreInputSchema = z.object({});

export const deleteStore = storeProcedure
  .input(deleteStoreInputSchema)
  .mutation(async ({ input, ctx }) => {
    // storeId comes from middleware context, ownership already validated      
    await runEffect(deleteStoreEffect((ctx as any).storeId, ctx.user!.id));
    
    return {
      success: true,
      message: "Store deleted successfully",
    };
  });
