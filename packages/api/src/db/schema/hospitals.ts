import {
    pgTable,
    varchar,
    text,
    decimal,
    boolean,
    timestamp,
} from "drizzle-orm/pg-core";

// ============================================
// Hospitals Table
// ============================================
export const hospitals = pgTable("hospitals", {
    id: varchar("id", { length: 20 }).primaryKey(), // HSP001
    name: varchar("name", { length: 255 }).notNull(),
    address: text("address"),
    city: varchar("city", { length: 100 }),
    phone: varchar("phone", { length: 20 }),
    email: varchar("email", { length: 255 }),
    image: text("image"),
    rating: decimal("rating", { precision: 2, scale: 1 }).default("0"),
    latitude: decimal("latitude", { precision: 10, scale: 7 }),
    longitude: decimal("longitude", { precision: 10, scale: 7 }),
    isActive: boolean("is_active").default(true),
    createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ============================================
// Hospital Facilities
// ============================================
export const hospitalFacilities = pgTable("hospital_facilities", {
    id: varchar("id", { length: 20 }).primaryKey(), // HFC001
    hospitalId: varchar("hospital_id", { length: 20 })
        .references(() => hospitals.id, { onDelete: "cascade" })
        .notNull(),
    name: varchar("name", { length: 100 }).notNull(),
});
