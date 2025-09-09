// src/trpc/procedures/products/get.ts
import { storeProcedure } from '../../router';
import { getProducts as getProductsEffect } from '../../../effects/products';
import { runEffect } from '../../../utils/runEffect';
import { getProductsSchema } from './schemas';

export const getProducts = storeProcedure
  .input(getProductsSchema)
  .query(async ({ input, ctx }) => {
    const storeProducts = await runEffect(getProductsEffect({
      storeId: (ctx as any).storeId,
    }));
    
    const mappedProducts = storeProducts.map(product => ({
      ...product,
      createdAt: new Date(product.createdAt),
      updatedAt: new Date(product.updatedAt),
    }));
    
    return {
      success: true,
      products: mappedProducts,
      count: mappedProducts.length,
    };
  });
