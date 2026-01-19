import { Router } from "express";
import { labService } from "../services/lab.service.js";
import { requireAuth } from "../middleware/auth.middleware.js";

const router = Router();

// List lab tests (public)
router.get("/tests", async (req, res, next) => {
    try {
        const tests = await labService.listTests({
            category: req.query.category as string,
            search: req.query.search as string,
            limit: req.query.limit ? Number(req.query.limit) : 20,
            offset: req.query.offset ? Number(req.query.offset) : 0,
        });

        res.json(tests);
    } catch (error) {
        next(error);
    }
});

// Get categories (public)
router.get("/categories", async (req, res, next) => {
    try {
        const categories = await labService.getCategories();
        res.json(categories);
    } catch (error) {
        next(error);
    }
});

// Get test by ID (public)
router.get("/tests/:id", async (req, res, next) => {
    try {
        const test = await labService.getTestById(req.params.id);

        if (!test) {
            return res.status(404).json({ error: "Test not found" });
        }

        res.json(test);
    } catch (error) {
        next(error);
    }
});

// Create booking (authenticated)
router.post("/bookings", requireAuth, async (req, res, next) => {
    try {
        const userId = (req as any).user.id;
        const booking = await labService.createBooking(userId, req.body);
        res.status(201).json(booking);
    } catch (error) {
        next(error);
    }
});

// Get user bookings (authenticated)
router.get("/bookings", requireAuth, async (req, res, next) => {
    try {
        const userId = (req as any).user.id;
        const bookings = await labService.getUserBookings(userId);
        res.json(bookings);
    } catch (error) {
        next(error);
    }
});

export default router;
