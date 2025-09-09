import Database from 'better-sqlite3';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import * as schema from './schema';

// Create database connection
const sqlite = new Database('./sqlite.db');

// Create Drizzle database instance with schema
export const db = drizzle(sqlite, { schema });

// Export schema for easy access
export * from './schema';
