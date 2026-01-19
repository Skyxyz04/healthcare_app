import {
    pgTable,
    varchar,
    integer,
    timestamp,
} from "drizzle-orm/pg-core";
import { consultations } from "./consultations";
import { medicines } from "./medicines";

// ============================================
// Prescriptions Table
// ============================================
export const prescriptions = pgTable("prescriptions", {
    id: varchar("id", { length: 20 }).primaryKey(), // RX001
    consultationId: varchar("consultation_id", { length: 20 })
        .references(() => consultations.id, { onDelete: "cascade" })
        .notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    expiresAt: timestamp("expires_at").notNull(), // 3 days from consultation
    status: varchar("status", { length: 50 }).default("active").notNull(), // active, redeemed, expired
});

// ============================================
// Prescription Items
// ============================================
export const prescriptionItems = pgTable("prescription_items", {
    id: varchar("id", { length: 20 }).primaryKey(), // RXI001
    prescriptionId: varchar("prescription_id", { length: 20 })
        .references(() => prescriptions.id, { onDelete: "cascade" })
        .notNull(),
    medicineId: varchar("medicine_id", { length: 20 })
        .references(() => medicines.id, { onDelete: "cascade" })
        .notNull(),
    dosage: varchar("dosage", { length: 100 }).notNull(), // "3x1 sesudah makan"
    quantity: varchar("quantity", { length: 100 }).notNull(), // "1 Strip (10 tablet)"
    price: integer("price").notNull(),
});
