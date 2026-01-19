import {
    pgTable,
    varchar,
    text,
    timestamp,
} from "drizzle-orm/pg-core";

// ============================================
// Articles Table
// ============================================
export const articles = pgTable("articles", {
    id: varchar("id", { length: 20 }).primaryKey(), // ART001
    title: varchar("title", { length: 255 }).notNull(),
    content: text("content"),
    summary: varchar("summary", { length: 500 }),
    category: varchar("category", { length: 100 }),
    image: text("image"),
    author: varchar("author", { length: 255 }),
    createdAt: timestamp("created_at").defaultNow().notNull(),
});
