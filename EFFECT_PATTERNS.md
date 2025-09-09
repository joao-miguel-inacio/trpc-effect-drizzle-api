# 🎯 Effect Patterns: `gen` vs `pipe` Guide

## 🤔 **When to Use Each Pattern**

### **Use `pipe` + Functional Composition When:**

✅ **Simple linear transformations**
```typescript
export const getStoresByOwner = (ownerId: string) =>
  pipe(
    queryStoresByOwner(ownerId),           // Step 1: Query
    Effect.tap(logResults),                // Step 2: Log  
    Effect.map(formatStores)               // Step 3: Transform
  );
```

✅ **Better traceability and debugging**
```typescript
export const createStore = (request: CreateStoreRequest) =>
  pipe(
    buildNewStore(request),               // Clear step 1
    Effect.flatMap(validateBusinessRules), // Clear step 2  
    Effect.flatMap(insertStore),          // Clear step 3
    Effect.tap(logStoreCreation)          // Clear step 4
  );
```

✅ **Reusable building blocks**
```typescript
const logOperation = (operation: string) => (data: any) =>
  Effect.tap(() => Effect.log(`${operation}: ${JSON.stringify(data)}`));

const handleDbError = (operation: string) =>
  Effect.mapError(() => new DatabaseError({ operation }));

// Compose reusable pieces
export const createStore = (request: CreateStoreRequest) =>
  pipe(
    buildNewStore(request),
    Effect.flatMap(insertStore),
    Effect.tap(logOperation("Store created")),
    handleDbError("insert")
  );
```

### **Use `gen` When:**

✅ **Complex business logic with multiple variables**
```typescript
export const transferStoreOwnership = (storeId: string, fromUserId: string, toUserId: string) =>
  Effect.gen(function* () {
    // Need to work with multiple variables
    const store = yield* validateStoreOwnership(storeId, fromUserId);
    const newOwner = yield* validateUser(toUserId);
    const permissions = yield* checkTransferPermissions(store, newOwner);
    
    // Complex conditional logic
    if (store.hasActiveProducts) {
      yield* notifyActiveProductOwners(store);
    }
    
    const updatedStore = yield* transferOwnership(store, newOwner, permissions);
    yield* auditTransfer(store, newOwner, fromUserId);
    
    return updatedStore;
  });
```

✅ **Error handling with multiple failure points**
```typescript
export const processStorePayment = (storeId: string, amount: number) =>
  Effect.gen(function* () {
    const store = yield* validateStoreOwnership(storeId, userId);
    
    // Multiple potential failure points
    const paymentMethod = yield* getPaymentMethod(store.ownerId);
    const taxInfo = yield* calculateTax(store, amount);
    
    try {
      const charge = yield* processCharge(paymentMethod, amount + taxInfo.tax);
      const receipt = yield* generateReceipt(charge, taxInfo);
      return receipt;
    } catch (error) {
      yield* refundCharge(charge);
      return yield* Effect.fail(new PaymentError({ message: "Payment failed" }));
    }
  });
```

## 🔄 **Validation Strategy**

### **Recommended Approach:**

```typescript
// 1. tRPC handles HTTP validation (format, required fields)
.input(z.object({
  name: z.string().min(1, 'Name required'),
  email: z.string().email('Valid email required')
}))

// 2. Effect handles business validation (domain rules)
const validateBusinessRules = (request: CreateStoreRequest) =>
  Effect.gen(function* () {
    // Check business constraints
    const existingStore = yield* checkDuplicateStoreName(request.name, request.ownerId);
    if (existingStore) {
      return yield* Effect.fail(new BusinessLogicError({
        message: "Store name already exists for this user"
      }));
    }
    
    // Check user limits
    const userStores = yield* getStoresByOwner(request.ownerId);
    if (userStores.length >= 10) {
      return yield* Effect.fail(new BusinessLogicError({
        message: "Maximum store limit reached"
      }));
    }
    
    return request;
  });
```

## 📊 **Performance & Traceability**

### **Traceability with `pipe`:**
```typescript
export const createStoreWithTracing = (request: CreateStoreRequest) =>
  pipe(
    Effect.succeed(request),
    Effect.tap(() => Effect.log("🏁 Starting store creation")),
    Effect.flatMap(validateBusinessRules),
    Effect.tap(() => Effect.log("✅ Business rules validated")),
    Effect.flatMap(buildNewStore),
    Effect.tap(() => Effect.log("🏗️ Store object built")),
    Effect.flatMap(insertStore),
    Effect.tap(() => Effect.log("💾 Store inserted to database")),
    Effect.tap(() => Effect.log("🎉 Store creation completed"))
  );
```

### **Debugging Benefits:**
- Each `pipe` step is a clear function call
- Easy to add `.tap(Effect.log(...))` between any steps
- Stack traces show exact function names
- Can easily comment out or reorder steps

## 🎯 **Best Practices**

### **1. Mix Both Patterns Appropriately**
```typescript
// Simple operations: use pipe
export const getStore = (id: string) =>
  pipe(
    queryStoreById(id),
    Effect.flatMap(ensureExists),
    Effect.tap(logAccess)
  );

// Complex business logic: use gen
export const archiveStoreWithProducts = (storeId: string) =>
  Effect.gen(function* () {
    const store = yield* getStore(storeId);
    const products = yield* getProductsByStore(storeId);
    
    // Complex orchestration
    if (products.length > 0) {
      yield* archiveProducts(products);
      yield* notifyCustomers(products);
    }
    
    const archivedStore = yield* archiveStore(store);
    yield* updateSearchIndex(archivedStore);
    
    return archivedStore;
  });
```

### **2. Create Small, Composable Functions**
```typescript
// Building blocks
const queryStore = (id: string) => /* ... */;
const ensureExists = (stores: Store[]) => /* ... */;
const logAccess = (store: Store) => /* ... */;

// Compose them
export const getStore = (id: string) =>
  pipe(
    queryStore(id),
    Effect.flatMap(ensureExists),
    Effect.tap(logAccess)
  );
```

### **3. Consistent Error Handling**
```typescript
const handleDbError = (operation: string) =>
  Effect.mapError((error: unknown) => new DatabaseError({
    message: `Database ${operation} failed`,
    operation
  }));

// Apply consistently
export const createStore = (request: CreateStoreRequest) =>
  pipe(
    buildNewStore(request),
    Effect.flatMap(insertStore),
    handleDbError("insert")
  );
```