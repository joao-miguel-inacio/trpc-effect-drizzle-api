import { Effect, Context, Console } from "effect"

// service declaration
export class RandomService extends Context.Tag("RandomService")<
  RandomService,
  {
    readonly next: Effect.Effect<number>
  }
>() {}

// service implementation - should only hanlde basic implementation
export const randomServiceImpl = {
  next: Effect.sync(() => Math.random()),
}

// service program - should handle business logic and workflow
export const logRandomNumber = Effect.gen(function* () {
    
  // with pipe
  const randomNumber = yield* RandomService.pipe(
    Effect.andThen(service => service.next)
  )

  // with gen
  // Effect.gen(function* () {
  //   const service = yield* RandomService 
  //   const number = yield* service.next
  // })

  yield* Console.log(`Random number: ${randomNumber}`)
  return randomNumber
})

// // providing the implementation
// const runnable = Effect.provideService(logRandomNumber, RandomService, randomServiceImpl)

// // using the service
// Effect.runPromise(runnable)