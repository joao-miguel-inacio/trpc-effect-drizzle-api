// Example: createStore effect using Database Layer
import { Effect } from "effect";
import { randomUUID } from "crypto";
import { stores } from "../../db/schema";
import { DatabaseError } from "../errors";
import { DatabaseService } from "../../services/Database";
import { RandomService } from "../../services/Random";
import type { CreateStoreRequest } from "./types";

export const createStoreWithDbLayer = Effect.fn("createStoreWithDbLayer")(function* (request: CreateStoreRequest) {
  // Get services we need
  const dbService = yield* DatabaseService;
  const randomService = yield* RandomService;

  const storeData = {
    id: randomUUID(),
    name: request.name,
    description: request.description || '',
    ownerId: request.ownerId,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  // Use the database service instead of importing db directly
  yield* dbService.query(db => 
    db.insert(stores).values(storeData)
  ).pipe(
    Effect.mapError(() => new DatabaseError({
      message: "Failed to create store",
      operation: "insert"
    }))
  );

  const randomNumber = yield* randomService.next;
  console.log(`🎲 Store "${storeData.name}" created with random number: ${randomNumber}`);

  return storeData;
});
