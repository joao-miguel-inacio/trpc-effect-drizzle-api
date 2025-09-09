import { Effect, Context, Layer } from "effect"
import Database from 'better-sqlite3'
import { drizzle } from 'drizzle-orm/better-sqlite3'
import * as schema from '../db/schema'
import type { BetterSQLite3Database } from 'drizzle-orm/better-sqlite3'

export class DatabaseService extends Context.Tag("DatabaseService")<
  DatabaseService,
  {
    readonly db: BetterSQLite3Database<typeof schema>
    readonly query: <T>(operation: (db: BetterSQLite3Database<typeof schema>) => Promise<T>) => Effect.Effect<T>
  }
>() {}

const databaseServiceImpl = Effect.gen(function* () {
  const sqlite = new Database('./sqlite.db')
  const db = drizzle(sqlite, { schema })
  
  return {
    db,
    query: <T>(operation: (db: BetterSQLite3Database<typeof schema>) => Promise<T>) =>
      Effect.promise(() => operation(db))
  }
})

export const DatabaseServiceLive = Layer.effect(DatabaseService, databaseServiceImpl)

export const withDatabase = <A>(
  operation: (db: BetterSQLite3Database<typeof schema>) => Promise<A>
) =>
  Effect.gen(function* () {
    const dbService = yield* DatabaseService
    return yield* dbService.query(operation)
  })