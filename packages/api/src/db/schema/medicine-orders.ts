import {
    pgTable,
    uuid,
    varchar,
    integer,
    timestamp,
} from "drizzle-orm/pg-core";
import { users } from "./users";
import { pharmacies, medicines } from "./medicines";
import { prescriptions } from "./prescriptions";

// ============================================
// Medicine Orders Table
// ============================================
export const medicineOrders = pgTable("medicine_orders", {
    id: varchar("id", { length: 20 }).primaryKey(), // ORD001
    userId: uuid("user_id")
        .references(() => users.id, { onDelete: "cascade" })
        .notNull(),
    pharmacyId: varchar("pharmacy_id", { length: 20 })
        .references(() => pharmacies.id, { onDelete: "set null" }),
    prescriptionId: varchar("prescription_id", { length: 20 })
        .references(() => prescriptions.id, { onDelete: "set null" }),
    subtotal: integer("subtotal").notNull(),
    deliveryFee: integer("delivery_fee").default(0),
    serviceFee: integer("service_fee").default(0),
    total: integer("total").notNull(),
    status: varchar("status", { length: 50 }).default("pending").notNull(), // pending, processing, delivered
    paymentMethod: varchar("payment_method", { length: 50 }).default("wallet"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ============================================
// Medicine Order Items
// ============================================
export const medicineOrderItems = pgTable("medicine_order_items", {
    id: varchar("id", { length: 20 }).primaryKey(), // ORI001
    orderId: varchar("order_id", { length: 20 })
        .references(() => medicineOrders.id, { onDelete: "cascade" })
        .notNull(),
    medicineId: varchar("medicine_id", { length: 20 })
        .references(() => medicines.id, { onDelete: "cascade" })
        .notNull(),
    quantity: integer("quantity").notNull(),
    price: integer("price").notNull(),
});
