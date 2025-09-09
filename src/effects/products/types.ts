export interface CreateProductRequest {
  readonly name: string;
  readonly description?: string;
  readonly price: number;
  readonly storeId: string;
}

export interface UpdateProductRequest {
  readonly id: string;
  readonly storeId: string;
  readonly name?: string;
  readonly description?: string;
  readonly price?: number;
}

export interface GetProductsRequest {
  readonly storeId: string;
}

export interface DeleteProductRequest {
  readonly id: string;
  readonly storeId: string;
}
