import { Router } from "express";
import { appointmentsService } from "../services/appointments.service.js";
import { requireAuth } from "../middleware/auth.middleware.js";

const router = Router();

// All routes require authentication
router.use(requireAuth);

// Get user appointments
router.get("/", async (req, res, next) => {
    try {
        const userId = (req as any).user.id;
        const appointments = await appointmentsService.getUserAppointments(userId);
        res.json(appointments);
    } catch (error) {
        next(error);
    }
});

// Create appointment
router.post("/", async (req, res, next) => {
    try {
        const userId = (req as any).user.id;
        const { doctorId, scheduledDate, scheduledTime, notes } = req.body;

        if (!doctorId || !scheduledDate || !scheduledTime) {
            return res.status(400).json({ error: "doctorId, scheduledDate, and scheduledTime are required" });
        }

        const appointment = await appointmentsService.create(userId, {
            doctorId,
            scheduledDate,
            scheduledTime,
            notes,
        });

        res.status(201).json(appointment);
    } catch (error) {
        next(error);
    }
});

// Get appointment by ID
router.get("/:id", async (req, res, next) => {
    try {
        const appointment = await appointmentsService.getById(req.params.id);

        if (!appointment) {
            return res.status(404).json({ error: "Appointment not found" });
        }

        res.json(appointment);
    } catch (error) {
        next(error);
    }
});

// Update appointment status
router.patch("/:id", async (req, res, next) => {
    try {
        const { status } = req.body;
        const updated = await appointmentsService.updateStatus(req.params.id, status);
        res.json(updated);
    } catch (error) {
        next(error);
    }
});

// Cancel appointment
router.delete("/:id", async (req, res, next) => {
    try {
        await appointmentsService.cancel(req.params.id);
        res.status(204).send();
    } catch (error) {
        next(error);
    }
});

export default router;
