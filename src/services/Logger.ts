import { Effect, Context, Layer, Console } from "effect"

// 1. Define the service
export class LoggerService extends Context.Tag("LoggerService")<
  LoggerService,
  {
    readonly log: (message: string) => Effect.Effect<void>
  }
>() {}

// 2. Create the implementation
export const loggerServiceImpl = {
  log: (message: string) => Console.log(`[LOG] ${message}`)
}

// 3. Create the layer (wrapper around the service)
export const LoggerServiceLive = Layer.succeed(LoggerService, loggerServiceImpl)