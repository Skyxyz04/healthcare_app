import {
    pgTable,
    uuid,
    varchar,
    text,
    timestamp,
} from "drizzle-orm/pg-core";
import { users } from "./users";
import { doctors } from "./doctors";

// ============================================
// Consultations Table
// ============================================
export const consultations = pgTable("consultations", {
    id: varchar("id", { length: 20 }).primaryKey(), // CNS001
    userId: uuid("user_id")
        .references(() => users.id, { onDelete: "cascade" })
        .notNull(),
    doctorId: varchar("doctor_id", { length: 20 })
        .references(() => doctors.id, { onDelete: "cascade" })
        .notNull(),
    status: varchar("status", { length: 50 }).default("scheduled").notNull(), // scheduled, ongoing, completed, cancelled
    diagnosis: text("diagnosis"),
    notes: text("notes"),
    startTime: timestamp("start_time"),
    endTime: timestamp("end_time"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ============================================
// Consultation Messages
// ============================================
export const consultationMessages = pgTable("consultation_messages", {
    id: varchar("id", { length: 20 }).primaryKey(), // MSG001
    consultationId: varchar("consultation_id", { length: 20 })
        .references(() => consultations.id, { onDelete: "cascade" })
        .notNull(),
    senderId: varchar("sender_id", { length: 50 }).notNull(), // user or doctor id
    senderType: varchar("sender_type", { length: 20 }).notNull(), // user, doctor
    message: text("message").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
});
