// src/effects/products/get.ts
import { Effect } from "effect";
import { eq, desc } from "drizzle-orm";
import { products } from "../../db/schema";
import { DatabaseError } from "../errors";
import { withDatabase } from "../../services/Database";
import type { GetProductsRequest } from "./types";

export const getProducts = Effect.fn("getProducts")(function* (request: GetProductsRequest) {
  const storeProducts = yield* withDatabase(db =>
    db.select()
      .from(products)
      .where(eq(products.storeId, request.storeId))
      .orderBy(desc(products.createdAt))
  ).pipe(
    Effect.mapError(() => new DatabaseError({
      message: "Failed to fetch products",
      operation: "select"
    }))
  );

  return storeProducts;
});