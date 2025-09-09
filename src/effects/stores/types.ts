// src/effects/stores/types.ts

export interface CreateStoreRequest {
  readonly name: string;
  readonly description?: string;
  readonly ownerId: string;
}

export interface UpdateStoreRequest {
  readonly id: string;
  readonly name?: string;
  readonly description?: string;
  readonly ownerId: string;
}
