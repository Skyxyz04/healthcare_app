import {
    pgTable,
    uuid,
    varchar,
    integer,
    date,
    time,
    timestamp,
    text,
} from "drizzle-orm/pg-core";
import { users } from "./users";
import { labTests } from "./lab-tests";

// ============================================
// Lab Bookings Table
// ============================================
export const labBookings = pgTable("lab_bookings", {
    id: varchar("id", { length: 20 }).primaryKey(), // LBK001
    userId: uuid("user_id")
        .references(() => users.id, { onDelete: "cascade" })
        .notNull(),
    labTestId: varchar("lab_test_id", { length: 20 })
        .references(() => labTests.id, { onDelete: "cascade" })
        .notNull(),
    scheduledDate: date("scheduled_date").notNull(),
    scheduledTime: time("scheduled_time"),
    price: integer("price").notNull(),
    status: varchar("status", { length: 50 }).default("pending").notNull(), // pending, confirmed, completed, cancelled
    result: text("result"), // Lab result
    resultDate: timestamp("result_date"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
});
