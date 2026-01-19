import { Router } from "express";
import { controlSchedulesService } from "../services/control-schedules.service.js";
import { requireAuth } from "../middleware/auth.middleware.js";

const router = Router();

// All routes require authentication
router.use(requireAuth);

// Get user's control schedules
router.get("/", async (req, res, next) => {
    try {
        const userId = (req as any).user.id;
        const schedules = await controlSchedulesService.getUserSchedules(userId);
        res.json(schedules);
    } catch (error) {
        next(error);
    }
});

// Get single schedule with doctor info
router.get("/:id", async (req, res, next) => {
    try {
        const schedule = await controlSchedulesService.getScheduleById(req.params.id);
        if (!schedule) {
            return res.status(404).json({ error: "Schedule not found" });
        }
        res.json(schedule);
    } catch (error) {
        next(error);
    }
});

// Create control schedule
router.post("/", async (req, res, next) => {
    try {
        const userId = (req as any).user.id;
        const schedule = await controlSchedulesService.createSchedule({
            userId,
            doctorId: req.body.doctorId,
            scheduledDate: req.body.scheduledDate,
            scheduledTime: req.body.scheduledTime,
            notes: req.body.notes,
        });
        res.status(201).json(schedule);
    } catch (error) {
        next(error);
    }
});

// Update schedule status
router.patch("/:id/status", async (req, res, next) => {
    try {
        const updated = await controlSchedulesService.updateStatus(
            req.params.id,
            req.body.status
        );
        res.json(updated);
    } catch (error) {
        next(error);
    }
});

export default router;
