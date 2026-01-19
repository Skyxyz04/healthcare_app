import { db } from "../db/index.js";
import { eq, and, desc } from "drizzle-orm";
import { notifications } from "../db/schema/index.js";

export const notificationsService = {
    // Get user notifications
    async getAll(userId: string, options?: { type?: string; limit?: number }) {
        const { type, limit = 50 } = options || {};

        const conditions = [eq(notifications.userId, userId)];

        if (type) {
            conditions.push(eq(notifications.type, type));
        }

        return db.query.notifications.findMany({
            where: and(...conditions),
            orderBy: desc(notifications.createdAt),
            limit,
        });
    },

    // Get unread count
    async getUnreadCount(userId: string) {
        const unread = await db.query.notifications.findMany({
            where: and(
                eq(notifications.userId, userId),
                eq(notifications.isRead, false)
            ),
        });

        return unread.length;
    },

    // Mark as read
    async markAsRead(id: string) {
        const [updated] = await db
            .update(notifications)
            .set({ isRead: true })
            .where(eq(notifications.id, id))
            .returning();

        return updated;
    },

    // Mark all as read
    async markAllAsRead(userId: string) {
        await db
            .update(notifications)
            .set({ isRead: true })
            .where(eq(notifications.userId, userId));
    },

    // Create notification
    async create(
        userId: string,
        data: {
            type: string;
            title: string;
            message: string;
            icon?: string;
            link?: string;
        }
    ) {
        const notificationId = `NTF${Date.now()}`;
        const [notification] = await db
            .insert(notifications)
            .values({
                id: notificationId,
                userId,
                type: data.type,
                title: data.title,
                message: data.message,
                icon: data.icon,
                link: data.link,
            })
            .returning();

        return notification;
    },
};
