// src/trpc/procedures/products/schemas.ts
import { z } from 'zod';

// Validation schemas for product operations (storeId comes from X-Store-ID header via middleware)
export const createProductSchema = z.object({
  name: z.string().min(1, 'Product name is required'),
  description: z.string().optional(),
  price: z.number().int().min(0, 'Price must be a positive number'), // in cents
});

export const updateProductSchema = z.object({
  id: z.string(),
  name: z.string().min(1, 'Product name is required').optional(),
  description: z.string().optional(),
  price: z.number().int().min(0, 'Price must be a positive number').optional(), // in cents
});

export const deleteProductSchema = z.object({
  id: z.string(),
});

export const getProductsSchema = z.object({
  // No input needed - storeId comes from header
});
