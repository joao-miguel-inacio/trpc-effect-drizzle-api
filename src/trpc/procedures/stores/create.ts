// src/trpc/procedures/stores/create.ts
import { Effect } from 'effect';
import { protectedProcedure } from '../../router';
import { createStore as createStoreEffect } from '../../../effects/stores';
import { createStoreSchema } from './schemas';
import { runEffect } from '../../../utils/runEffect';
import { RandomService, randomServiceImpl } from '../../../services/Random';

export const createStore = protectedProcedure
  .input(createStoreSchema)
  .mutation(async ({ input, ctx }) => {      
    console.log(`🏪 Creating store "${input.name}" for user: ${ctx.user?.email}`);
    
    // First provide the RandomService, then use runEffect
    const storeWithDependencies = createStoreEffect({
      name: input.name,
      description: input.description,
      ownerId: ctx.user!.id,
    });

    // If an Effect uses a service, that Effect CANNOT run unless the service is provided via Effect.provideService
    const storeWithoutDependencies = Effect.provideService(
      storeWithDependencies, 
      RandomService, 
      randomServiceImpl
    );
    
    const store = await runEffect(storeWithoutDependencies);
    
    return {
      success: true,
      message: "Store created successfully",
      store: {
        ...store,
        createdAt: new Date(store.createdAt),
        updatedAt: new Date(store.updatedAt),
      },
    };
  });
