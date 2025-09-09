// src/effects/stores/update.ts
import { Effect } from "effect";
import { eq, and } from "drizzle-orm";
import { stores } from "../../db/schema";
import { DatabaseError } from "../errors";
import { withDatabase } from "../../services/Database";
import type { UpdateStoreRequest } from "./types";

export const updateStore = Effect.fn("updateStore")(function* (request: UpdateStoreRequest) {
  yield* withDatabase(db =>
    db.update(stores)
      .set({
        updatedAt: new Date().toISOString(),
        ...(request.name && { name: request.name }),
        ...(request.description !== undefined && { description: request.description }),
      })
      .where(and(eq(stores.id, request.id), eq(stores.ownerId, request.ownerId)))
  ).pipe(
    Effect.mapError(() => new DatabaseError({
      message: "Failed to update store",
      operation: "update"
    })),
    Effect.asVoid
  );
});
