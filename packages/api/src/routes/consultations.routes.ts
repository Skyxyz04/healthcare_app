import { Router } from "express";
import { consultationsService } from "../services/consultations.service.js";
import { requireAuth } from "../middleware/auth.middleware.js";

const router = Router();

// Get user's consultations (history) - supports both auth session and userId query param
router.get("/", async (req, res, next) => {
    try {
        // Try to get userId from auth session first, fallback to query param
        const userId = (req as any).user?.id || req.query.userId as string;

        if (!userId) {
            return res.status(400).json({ error: "userId is required" });
        }

        const consultations = await consultationsService.getUserConsultations(userId);
        res.json(consultations);
    } catch (error) {
        next(error);
    }
});

// All routes below require authentication
router.use(requireAuth);

// Start consultation
router.post("/", async (req, res, next) => {
    try {
        const userId = (req as any).user.id;
        const { doctorId } = req.body;

        if (!doctorId) {
            return res.status(400).json({ error: "doctorId is required" });
        }

        const consultation = await consultationsService.start({ userId, doctorId });
        res.status(201).json(consultation);
    } catch (error) {
        next(error);
    }
});

// Get consultation by ID
router.get("/:id", async (req, res, next) => {
    try {
        const consultation = await consultationsService.getById(req.params.id);

        if (!consultation) {
            return res.status(404).json({ error: "Consultation not found" });
        }

        res.json(consultation);
    } catch (error) {
        next(error);
    }
});

// Get messages
router.get("/:id/messages", async (req, res, next) => {
    try {
        const messages = await consultationsService.getMessages(req.params.id);
        res.json(messages);
    } catch (error) {
        next(error);
    }
});

// Send message
router.post("/:id/messages", async (req, res, next) => {
    try {
        const userId = (req as any).user.id;
        const { message } = req.body;

        if (!message) {
            return res.status(400).json({ error: "message is required" });
        }

        // Determine sender type based on user role (simplified - using patient for now)
        const senderType = "patient";

        const msg = await consultationsService.sendMessage(
            req.params.id,
            userId,
            senderType,
            message
        );

        res.status(201).json(msg);
    } catch (error) {
        next(error);
    }
});

// End consultation
router.post("/:id/end", async (req, res, next) => {
    try {
        const { diagnosis, notes } = req.body;
        const updated = await consultationsService.end(req.params.id, {
            diagnosis,
            notes,
        });
        res.json(updated);
    } catch (error) {
        next(error);
    }
});

export default router;
