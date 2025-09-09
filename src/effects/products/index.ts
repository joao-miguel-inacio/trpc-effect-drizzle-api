// src/effects/products/index.ts
export { createProduct } from './create';
export { updateProduct } from './update';
export { deleteProduct } from './delete';
export { getProducts } from './get';
export type { 
  CreateProductRequest, 
  UpdateProductRequest, 
  DeleteProductRequest, 
  GetProductsRequest 
} from './types';
