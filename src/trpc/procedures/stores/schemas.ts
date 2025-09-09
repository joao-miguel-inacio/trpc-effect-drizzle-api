// src/trpc/procedures/stores/schemas.ts
import { z } from 'zod';
import { storeInputSchema } from '../../middleware/store';

// Validation schemas for store operations
export const createStoreSchema = z.object({
  name: z.string().min(1, 'Store name is required'),
  description: z.string().optional(),
});

export const updateStoreSchema = storeInputSchema.extend({
  name: z.string().min(1, 'Store name is required').optional(),
  description: z.string().optional(),
});

export const deleteStoreSchema = storeInputSchema;
