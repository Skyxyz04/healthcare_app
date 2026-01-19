import {
    pgTable,
    uuid,
    varchar,
    timestamp,
    date,
    time,
    text,
} from "drizzle-orm/pg-core";
import { users } from "./users";
import { doctors } from "./doctors";

// ============================================
// Appointments Table
// ============================================
export const appointments = pgTable("appointments", {
    id: varchar("id", { length: 20 }).primaryKey(), // APT001
    userId: uuid("user_id")
        .references(() => users.id, { onDelete: "cascade" })
        .notNull(),
    doctorId: varchar("doctor_id", { length: 20 })
        .references(() => doctors.id, { onDelete: "cascade" })
        .notNull(),
    scheduledDate: date("scheduled_date").notNull(),
    scheduledTime: time("scheduled_time").notNull(),
    status: varchar("status", { length: 50 }).default("pending").notNull(), // pending, confirmed, completed, cancelled
    notes: text("notes"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
});
