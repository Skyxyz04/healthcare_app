import {
    pgTable,
    varchar,
    text,
    decimal,
    boolean,
    timestamp,
    time,
    integer,
} from "drizzle-orm/pg-core";
import { hospitals } from "./hospitals";

// ============================================
// Doctors Table
// ============================================
export const doctors = pgTable("doctors", {
    id: varchar("id", { length: 20 }).primaryKey(), // DOC001
    name: varchar("name", { length: 255 }).notNull(),
    specialization: varchar("specialization", { length: 100 }).notNull(),
    hospitalId: varchar("hospital_id", { length: 20 })
        .references(() => hospitals.id, { onDelete: "set null" }),
    experience: integer("experience").default(0), // Years of experience
    rating: decimal("rating", { precision: 2, scale: 1 }).default("0"),
    reviewCount: integer("review_count").default(0),
    consultationFee: integer("consultation_fee").notNull(),
    image: text("image"),
    isAvailable: boolean("is_available").default(true),
    createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ============================================
// Doctor Schedules
// ============================================
export const doctorSchedules = pgTable("doctor_schedules", {
    id: varchar("id", { length: 20 }).primaryKey(), // DSC001
    doctorId: varchar("doctor_id", { length: 20 })
        .references(() => doctors.id, { onDelete: "cascade" })
        .notNull(),
    dayOfWeek: integer("day_of_week").notNull(), // 0 = Sunday, 6 = Saturday
    startTime: time("start_time").notNull(),
    endTime: time("end_time").notNull(),
});

// ============================================
// Doctor Reviews
// ============================================
export const doctorReviews = pgTable("doctor_reviews", {
    id: varchar("id", { length: 20 }).primaryKey(), // DRV001
    doctorId: varchar("doctor_id", { length: 20 })
        .references(() => doctors.id, { onDelete: "cascade" })
        .notNull(),
    userId: varchar("user_id", { length: 20 }).notNull(),
    rating: integer("rating").notNull(), // 1-5
    comment: text("comment"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ============================================
// Payment Methods (for doctors)
// ============================================
export const paymentMethods = pgTable("payment_methods", {
    id: varchar("id", { length: 20 }).primaryKey(), // PMT001
    name: varchar("name", { length: 100 }).notNull(),
    icon: varchar("icon", { length: 50 }),
    isActive: boolean("is_active").default(true),
});
