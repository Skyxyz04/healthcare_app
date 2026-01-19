import {
    pgTable,
    varchar,
    text,
    integer,
    decimal,
    boolean,
    timestamp,
} from "drizzle-orm/pg-core";

// ============================================
// Lab Tests / Categories Table
// ============================================
export const labTests = pgTable("lab_tests", {
    id: varchar("id", { length: 20 }).primaryKey(), // LAB001
    name: varchar("name", { length: 255 }).notNull(),
    description: text("description"),
    category: varchar("category", { length: 100 }).notNull(), // Darah, Urin, PCR, etc.
    price: integer("price").notNull(),
    originalPrice: integer("original_price"),
    duration: varchar("duration", { length: 50 }), // "24-48 jam"
    rating: decimal("rating", { precision: 2, scale: 1 }).default("0"),
    reviewCount: integer("review_count").default(0),
    image: text("image"),
    isHomeService: boolean("is_home_service").default(false),
    isPopular: boolean("is_popular").default(false),
    createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ============================================
// Lab Test Includes (what's included in a test)
// ============================================
export const labTestIncludes = pgTable("lab_test_includes", {
    id: varchar("id", { length: 20 }).primaryKey(), // LTI001
    labTestId: varchar("lab_test_id", { length: 20 })
        .references(() => labTests.id, { onDelete: "cascade" })
        .notNull(),
    name: varchar("name", { length: 100 }).notNull(),
});
