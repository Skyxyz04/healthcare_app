import {
    pgTable,
    uuid,
    varchar,
    integer,
    timestamp,
} from "drizzle-orm/pg-core";
import { users } from "./users";

// ============================================
// Transactions / Wallet Table
// ============================================
export const transactions = pgTable("transactions", {
    id: varchar("id", { length: 20 }).primaryKey(), // TRX001
    userId: uuid("user_id")
        .references(() => users.id, { onDelete: "cascade" })
        .notNull(),
    type: varchar("type", { length: 50 }).notNull(), // topup, payment, refund
    amount: integer("amount").notNull(),
    description: varchar("description", { length: 255 }),
    referenceId: varchar("reference_id", { length: 50 }), // Order ID, consultation ID, etc.
    referenceType: varchar("reference_type", { length: 50 }), // order, consultation, lab
    status: varchar("status", { length: 50 }).default("completed").notNull(), // pending, completed, failed
    createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ============================================
// User Wallet Balance (derived from transactions)
// This table is for caching/quick lookup
// ============================================
export const userWallets = pgTable("user_wallets", {
    userId: uuid("user_id")
        .primaryKey()
        .references(() => users.id, { onDelete: "cascade" }),
    balance: integer("balance").default(0).notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
