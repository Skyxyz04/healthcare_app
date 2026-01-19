import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { env } from "../config/env.js";
import * as schema from "./schema/index.js";

// Create postgres client
const client = postgres(env.DATABASE_URL);

// Create drizzle database instance with schema
export const db = drizzle(client, { schema });

// Export for use in migrations
export { client };
