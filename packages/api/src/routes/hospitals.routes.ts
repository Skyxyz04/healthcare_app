import { Router } from "express";
import { hospitalsService } from "../services/hospitals.service.js";

const router = Router();

// List hospitals (public)
router.get("/", async (req, res, next) => {
    try {
        const hospitals = await hospitalsService.list({
            search: req.query.search as string,
            city: req.query.city as string,
            limit: req.query.limit ? Number(req.query.limit) : 20,
            offset: req.query.offset ? Number(req.query.offset) : 0,
        });

        res.json(hospitals);
    } catch (error) {
        next(error);
    }
});

// Get hospital by ID (public)
router.get("/:id", async (req, res, next) => {
    try {
        const hospital = await hospitalsService.getById(req.params.id);

        if (!hospital) {
            return res.status(404).json({ error: "Hospital not found" });
        }

        res.json(hospital);
    } catch (error) {
        next(error);
    }
});

export default router;
