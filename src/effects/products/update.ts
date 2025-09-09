// src/effects/products/update.ts
import { Effect } from "effect";
import { eq, and } from "drizzle-orm";
import { products } from "../../db/schema";
import { DatabaseError } from "../errors";
import { withDatabase } from "../../services/Database";
import type { UpdateProductRequest } from "./types";

export const updateProduct = Effect.fn("updateProduct")(function* (request: UpdateProductRequest) {
  yield* withDatabase(db =>
    db.update(products)
      .set({
        updatedAt: new Date().toISOString(),
        ...(request.name && { name: request.name }),
        ...(request.description !== undefined && { description: request.description }),
        ...(request.price !== undefined && { price: request.price }),
      })
      .where(and(eq(products.id, request.id), eq(products.storeId, request.storeId)))
  ).pipe(
    Effect.mapError(() => new DatabaseError({
      message: "Failed to update product",
      operation: "update"
    })),
    Effect.asVoid
  );
});
