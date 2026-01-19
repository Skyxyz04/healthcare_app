import {
    pgTable,
    uuid,
    varchar,
    text,
    boolean,
    timestamp,
} from "drizzle-orm/pg-core";
import { users } from "./users";

// ============================================
// Notifications Table
// ============================================
export const notifications = pgTable("notifications", {
    id: varchar("id", { length: 20 }).primaryKey(), // NTF001
    userId: uuid("user_id")
        .references(() => users.id, { onDelete: "cascade" })
        .notNull(),
    type: varchar("type", { length: 50 }).notNull(), // order, appointment, promo, reminder
    title: varchar("title", { length: 255 }).notNull(),
    message: text("message").notNull(),
    icon: varchar("icon", { length: 50 }), // Material icon name
    iconBg: varchar("icon_bg", { length: 100 }), // Icon background color
    iconColor: varchar("icon_color", { length: 100 }), // Icon color
    link: varchar("link", { length: 255 }), // App route
    actionText: varchar("action_text", { length: 100 }), // Button text
    isRead: boolean("is_read").default(false),
    createdAt: timestamp("created_at").defaultNow().notNull(),
});
