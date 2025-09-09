// src/effects/products/delete.ts
import { Effect } from "effect";
import { eq, and } from "drizzle-orm";
import { products } from "../../db/schema";
import { DatabaseError } from "../errors";
import { withDatabase } from "../../services/Database";
import type { DeleteProductRequest } from "./types";

export const deleteProduct = Effect.fn("deleteProduct")(function* (request: DeleteProductRequest) {
  yield* withDatabase(db =>
    db.delete(products)
      .where(and(
        eq(products.id, request.id),
        eq(products.storeId, request.storeId)
      ))
  ).pipe(
    Effect.mapError(() => new DatabaseError({
      message: "Failed to delete product",
      operation: "delete"
    })),
    Effect.asVoid
  );
});
