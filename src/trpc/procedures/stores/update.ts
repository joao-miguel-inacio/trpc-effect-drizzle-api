// src/trpc/procedures/stores/update.ts
import { storeProcedure } from '../../router';
import { updateStore as updateStoreEffect } from '../../../effects/stores';
import { runEffect } from '../../../utils/runEffect';
import { z } from 'zod';

// Update schema without storeId since it comes from middleware
const updateStoreInputSchema = z.object({
  name: z.string().min(1, 'Store name is required').optional(),
  description: z.string().optional(),
});

export const updateStore = storeProcedure
  .input(updateStoreInputSchema)
  .mutation(async ({ input, ctx }) => {
    // storeId comes from middleware context, user validated by auth middleware
    await runEffect(updateStoreEffect({
      id: (ctx as any).storeId,
      name: input.name,
      description: input.description,
      ownerId: ctx.user!.id,
    }));
    
    return {
      success: true,
      message: "Store updated successfully",
    };
  });
