import {
    pgTable,
    uuid,
    varchar,
    date,
    time,
    text,
    timestamp,
} from "drizzle-orm/pg-core";
import { users } from "./users";
import { doctors } from "./doctors";

// ============================================
// Control Schedules Table
// Track follow-up appointments with doctors
// ============================================
export const controlSchedules = pgTable("control_schedules", {
    id: varchar("id", { length: 20 }).primaryKey(), // CS001
    userId: uuid("user_id")
        .references(() => users.id, { onDelete: "cascade" })
        .notNull(),
    doctorId: varchar("doctor_id", { length: 20 })
        .references(() => doctors.id, { onDelete: "cascade" })
        .notNull(),
    scheduledDate: date("scheduled_date").notNull(),
    scheduledTime: time("scheduled_time"),
    status: varchar("status", { length: 50 }).default("pending").notNull(), // pending, completed, cancelled
    notes: text("notes"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
});
