import { Router } from "express";
import { doctorsService } from "../services/doctors.service.js";
import { requireAuth, optionalAuth } from "../middleware/auth.middleware.js";

const router = Router();

// List doctors (public)
router.get("/", optionalAuth, async (req, res, next) => {
    try {
        const doctors = await doctorsService.list({
            hospitalId: req.query.hospitalId as string,
            specialty: req.query.specialty as string,
            minRating: req.query.minRating ? Number(req.query.minRating) : undefined,
            maxPrice: req.query.maxPrice ? Number(req.query.maxPrice) : undefined,
            search: req.query.search as string,
            sortBy: req.query.sortBy as "rating" | "price" | "name",
            sortOrder: req.query.sortOrder as "asc" | "desc",
            limit: req.query.limit ? Number(req.query.limit) : 20,
            offset: req.query.offset ? Number(req.query.offset) : 0,
        });

        res.json(doctors);
    } catch (error) {
        next(error);
    }
});

// Get doctor by ID (public)
router.get("/:id", optionalAuth, async (req, res, next) => {
    try {
        const doctor = await doctorsService.getById(req.params.id);

        if (!doctor) {
            return res.status(404).json({ error: "Doctor not found" });
        }

        res.json(doctor);
    } catch (error) {
        next(error);
    }
});

// Add review (authenticated)
router.post("/:id/reviews", requireAuth, async (req, res, next) => {
    try {
        const userId = (req as any).user.id;
        const { rating, comment } = req.body;

        if (!rating || rating < 1 || rating > 5) {
            return res.status(400).json({ error: "Valid rating (1-5) is required" });
        }

        const review = await doctorsService.addReview(req.params.id, userId, {
            rating,
            comment,
        });

        res.status(201).json(review);
    } catch (error) {
        next(error);
    }
});

export default router;
