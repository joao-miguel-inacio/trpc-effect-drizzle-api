// src/effects/products/create.ts
import { Effect } from "effect";
import { products } from "../../db/schema";
import { DatabaseError } from "../errors";
import { withDatabase } from "../../services/Database";
import type { CreateProductRequest } from "./types";

export const createProduct = Effect.fn("createProduct")(function* (request: CreateProductRequest) {
  yield* withDatabase(db => 
    db.insert(products).values({
      id: crypto.randomUUID(),
      name: request.name,
      description: request.description || '',
      price: request.price,
      storeId: request.storeId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    })
  ).pipe(
    Effect.mapError(() => new DatabaseError({
      message: "Failed to create product",
      operation: "insert"
    })),
    Effect.asVoid
  );
});
