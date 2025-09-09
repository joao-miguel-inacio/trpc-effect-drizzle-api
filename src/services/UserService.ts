import { Effect, Context, Layer } from "effect"
import { LoggerService } from "./Logger"
import { RandomService } from "./Random";

// 1. initialize UserService
export class UserService extends Context.Tag("UserService")<
  UserService,
  {
    readonly createUser: (name: string, email: string) => Effect.Effect<{ id: string; name: string; email: string }>
    readonly deleteUser: (id: string) => Effect.Effect<void>
  }
>() {}

// 2. defined UserService implementation that uses LoggerService and RandomService
const userServiceImpl = Effect.gen(function* () {
  const logger = yield* LoggerService
  const random = yield* RandomService

  return {
    createUser: (name: string, email: string) => Effect.gen(function* () {
      yield* logger.log(`Creating user: ${name} (${email})`)
      
      const randomNumber = yield* random.next

      const user = {
        id: randomNumber.toString(),
        name,
        email
      }
      
      yield* logger.log(`User created with ID: ${user.id}`)
      return user
    }),
    
    deleteUser: (id: string) => Effect.gen(function* () {
      yield* logger.log(`Deleting user with ID: ${id}`)
      yield* logger.log(`User ${id} deleted successfully`)
    })
  }
})

// 3. Create layer for UserService - for any service with dependencies we need to use Layer.effect
export const UserServiceLive = Layer.effect(UserService, userServiceImpl)