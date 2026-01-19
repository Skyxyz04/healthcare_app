import {
    pgTable,
    varchar,
    text,
    decimal,
    integer,
    boolean,
    timestamp,
} from "drizzle-orm/pg-core";

// ============================================
// Medicines (Products) Table
// ============================================
export const medicines = pgTable("medicines", {
    id: varchar("id", { length: 20 }).primaryKey(), // MED001
    name: varchar("name", { length: 255 }).notNull(),
    description: text("description"),
    category: varchar("category", { length: 100 }).notNull(), // Obat Bebas, Vitamin, etc.
    price: integer("price").notNull(),
    originalPrice: integer("original_price"),
    discount: integer("discount").default(0),
    rating: decimal("rating", { precision: 2, scale: 1 }).default("0"),
    soldCount: integer("sold_count").default(0),
    image: text("image"),
    requiresPrescription: boolean("requires_prescription").default(false),
    createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ============================================
// Pharmacies Table
// ============================================
export const pharmacies = pgTable("pharmacies", {
    id: varchar("id", { length: 20 }).primaryKey(), // PHR001
    name: varchar("name", { length: 255 }).notNull(),
    location: varchar("location", { length: 255 }),
    latitude: decimal("latitude", { precision: 10, scale: 7 }),
    longitude: decimal("longitude", { precision: 10, scale: 7 }),
    rating: decimal("rating", { precision: 2, scale: 1 }).default("0"),
    deliveryTime: varchar("delivery_time", { length: 50 }), // "15-30 menit"
    isOpen: boolean("is_open").default(true),
    isInternal: boolean("is_internal").default(false), // true = Apotek Anugerah Sehat
    createdAt: timestamp("created_at").defaultNow().notNull(),
});
