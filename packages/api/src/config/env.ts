import { config } from "dotenv";
import { z } from "zod";

// Load .env from project root
config({ path: "../../.env" });

const envSchema = z.object({
    // Database
    DATABASE_URL: z.string().url(),
    POSTGRES_HOST: z.string().default("localhost"),
    POSTGRES_PORT: z.coerce.number().default(5432),
    POSTGRES_USER: z.string().default("healthcare"),
    POSTGRES_PASSWORD: z.string().default("healthcare123"),
    POSTGRES_DB: z.string().default("healthcare_dev"),

    // API Server
    API_PORT: z.coerce.number().default(3001),
    API_HOST: z.string().default("localhost"),
    NODE_ENV: z.enum(["development", "production", "test"]).default("development"),

    // Better Auth
    BETTER_AUTH_SECRET: z.string().min(32),
    BETTER_AUTH_URL: z.string().url().default("http://localhost:3001"),

    // CORS
    CORS_ORIGIN: z.string().default("http://localhost:5173"),
});

export type Env = z.infer<typeof envSchema>;

function validateEnv(): Env {
    const parsed = envSchema.safeParse(process.env);

    if (!parsed.success) {
        console.error("❌ Invalid environment variables:");
        console.error(parsed.error.flatten().fieldErrors);
        throw new Error("Invalid environment variables");
    }

    return parsed.data;
}

export const env = validateEnv();
