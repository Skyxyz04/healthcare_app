import { Router } from "express";
import { notificationsService } from "../services/notifications.service.js";
import { requireAuth } from "../middleware/auth.middleware.js";

const router = Router();

// All routes require authentication
router.use(requireAuth);

// Get notifications
router.get("/", async (req, res, next) => {
    try {
        const userId = (req as any).user.id;
        const notifications = await notificationsService.getAll(userId, {
            type: req.query.type as string,
            limit: req.query.limit ? Number(req.query.limit) : 50,
        });
        res.json(notifications);
    } catch (error) {
        next(error);
    }
});

// Get unread count
router.get("/unread-count", async (req, res, next) => {
    try {
        const userId = (req as any).user.id;
        const count = await notificationsService.getUnreadCount(userId);
        res.json({ count });
    } catch (error) {
        next(error);
    }
});

// Mark as read
router.patch("/:id/read", async (req, res, next) => {
    try {
        const updated = await notificationsService.markAsRead(req.params.id);
        res.json(updated);
    } catch (error) {
        next(error);
    }
});

// Mark all as read
router.post("/mark-all-read", async (req, res, next) => {
    try {
        const userId = (req as any).user.id;
        await notificationsService.markAllAsRead(userId);
        res.status(204).send();
    } catch (error) {
        next(error);
    }
});

export default router;
