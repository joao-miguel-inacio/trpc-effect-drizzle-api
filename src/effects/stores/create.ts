// src/effects/stores/create.ts
import { Effect, Console } from "effect";
import { randomUUID } from "crypto";
import { stores } from "../../db/schema";
import { DatabaseError } from "../errors";
import { RandomService } from "../../services/Random";
import { withDatabase } from "../../services/Database";
import type { CreateStoreRequest } from "./types";

export const createStore = Effect.fn("createStore")(function* (request: CreateStoreRequest) {

  const storeData = {
    id: randomUUID(),
    name: request.name,
    description: request.description || '',
    ownerId: request.ownerId,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  yield* withDatabase(db => 
    db.insert(stores).values(storeData)
  ).pipe(
    Effect.mapError(() => new DatabaseError({
      message: "Failed to create store",
      operation: "insert"
    }))
  );

  const randomService = yield* RandomService;
  const randomNumber = yield* randomService.next;
  console.log(`🎲 Store "${storeData.name}" created with random number: ${randomNumber}`);

  return storeData;
});
