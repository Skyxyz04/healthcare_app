import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "../db/index.js";
import { env } from "../config/env.js";
import * as schema from "../db/schema/index.js";

export const auth = betterAuth({
    database: drizzleAdapter(db, {
        provider: "pg",
        schema: {
            user: schema.users,
            session: schema.sessions,
            account: schema.accounts,
            verification: schema.verifications,
        },
    }),
    secret: env.BETTER_AUTH_SECRET,
    baseURL: env.BETTER_AUTH_URL,
    emailAndPassword: {
        enabled: true,
        autoSignIn: true,
    },
    session: {
        expiresIn: 60 * 60 * 24 * 7, // 7 days
        updateAge: 60 * 60 * 24, // 1 day
    },
    user: {
        additionalFields: {
            phone: {
                type: "string",
                required: false,
            },
            birthDate: {
                type: "string",
                required: false,
            },
            gender: {
                type: "string",
                required: false,
            },
            bloodType: {
                type: "string",
                required: false,
            },
        },
    },
});

// Export auth types for use in routes
export type Session = typeof auth.$Infer.Session;
export type User = typeof auth.$Infer.Session.user;
