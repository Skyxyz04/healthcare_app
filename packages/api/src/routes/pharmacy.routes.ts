import { Router } from "express";
import { pharmacyService } from "../services/pharmacy.service.js";
import { requireAuth } from "../middleware/auth.middleware.js";

const router = Router();

// List products (public)
router.get("/products", async (req, res, next) => {
    try {
        const products = await pharmacyService.listProducts({
            category: req.query.category as string,
            search: req.query.search as string,
            limit: req.query.limit ? Number(req.query.limit) : 20,
            offset: req.query.offset ? Number(req.query.offset) : 0,
        });

        res.json(products);
    } catch (error) {
        next(error);
    }
});

// Get categories (public)
router.get("/categories", async (req, res, next) => {
    try {
        const categories = await pharmacyService.getCategories();
        res.json(categories);
    } catch (error) {
        next(error);
    }
});

// Get product by ID (public)
router.get("/products/:id", async (req, res, next) => {
    try {
        const product = await pharmacyService.getProductById(req.params.id);

        if (!product) {
            return res.status(404).json({ error: "Product not found" });
        }

        res.json(product);
    } catch (error) {
        next(error);
    }
});

// List pharmacies (public)
router.get("/pharmacies", async (req, res, next) => {
    try {
        const pharmacies = await pharmacyService.listPharmacies();
        res.json(pharmacies);
    } catch (error) {
        next(error);
    }
});

// Create order (temporarily without auth for development)
router.post("/orders", async (req, res, next) => {
    try {
        // For development: get userId from request body
        const userId = req.body.userId;
        if (!userId) {
            return res.status(400).json({ error: "userId is required" });
        }
        const order = await pharmacyService.createOrder(userId, req.body);
        res.status(201).json(order);
    } catch (error) {
        next(error);
    }
});

// Get user orders (authenticated)
router.get("/orders", requireAuth, async (req, res, next) => {
    try {
        const userId = (req as any).user.id;
        const orders = await pharmacyService.getUserOrders(userId);
        res.json(orders);
    } catch (error) {
        next(error);
    }
});

export default router;
