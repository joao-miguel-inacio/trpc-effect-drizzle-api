// src/effects/stores/delete.ts
import { Effect } from "effect";
import { eq, and } from "drizzle-orm";
import { stores } from "../../db/schema";
import { DatabaseError } from "../errors";
import { withDatabase } from "../../services/Database";

export const deleteStore = Effect.fn("deleteStore")(function* (id: string, ownerId: string) {
  yield* withDatabase(db =>
    db.delete(stores)
      .where(and(eq(stores.id, id), eq(stores.ownerId, ownerId)))
  ).pipe(
    Effect.mapError(() => new DatabaseError({
      message: "Failed to delete store",
      operation: "delete"
    })),
    Effect.asVoid
  );
});
