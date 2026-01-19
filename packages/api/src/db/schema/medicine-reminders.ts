import {
    pgTable,
    uuid,
    varchar,
    time,
    date,
    boolean,
    timestamp,
} from "drizzle-orm/pg-core";
import { users } from "./users";
import { prescriptionItems } from "./prescriptions";

// ============================================
// Medicine Reminders Table
// Track daily medicine reminders for users
// ============================================
export const medicineReminders = pgTable("medicine_reminders", {
    id: varchar("id", { length: 20 }).primaryKey(), // MR001
    userId: uuid("user_id")
        .references(() => users.id, { onDelete: "cascade" })
        .notNull(),
    prescriptionItemId: varchar("prescription_item_id", { length: 20 })
        .references(() => prescriptionItems.id, { onDelete: "cascade" }),
    medicineName: varchar("medicine_name", { length: 255 }).notNull(),
    dosage: varchar("dosage", { length: 100 }).notNull(), // "3x1 sesudah makan"
    scheduledTime: time("scheduled_time").notNull(), // "08:00"
    reminderDate: date("reminder_date").notNull(), // Today's date
    taken: boolean("taken").default(false),
    takenAt: timestamp("taken_at"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
});
