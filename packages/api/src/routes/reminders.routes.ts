import { Router } from "express";
import { remindersService } from "../services/reminders.service.js";
import { requireAuth } from "../middleware/auth.middleware.js";

const router = Router();

// All routes require authentication
router.use(requireAuth);

// Get user's medicine reminders for today
router.get("/", async (req, res, next) => {
    try {
        const userId = (req as any).user.id;
        const date = req.query.date as string || new Date().toISOString().split('T')[0];
        const reminders = await remindersService.getUserReminders(userId, date);
        res.json(reminders);
    } catch (error) {
        next(error);
    }
});

// Mark medicine as taken
router.patch("/:id/taken", async (req, res, next) => {
    try {
        const reminder = await remindersService.markAsTaken(req.params.id);
        res.json(reminder);
    } catch (error) {
        next(error);
    }
});

// Undo mark as taken
router.patch("/:id/untaken", async (req, res, next) => {
    try {
        const reminder = await remindersService.markAsUntaken(req.params.id);
        res.json(reminder);
    } catch (error) {
        next(error);
    }
});

// Create reminder (usually done automatically from prescription)
router.post("/", async (req, res, next) => {
    try {
        const userId = (req as any).user.id;
        const reminder = await remindersService.createReminder({
            userId,
            medicineName: req.body.medicineName,
            dosage: req.body.dosage,
            scheduledTime: req.body.scheduledTime,
            reminderDate: req.body.reminderDate || new Date().toISOString().split('T')[0],
        });
        res.status(201).json(reminder);
    } catch (error) {
        next(error);
    }
});

export default router;
