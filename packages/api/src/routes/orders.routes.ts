import { Router } from "express";
import { ordersService } from "../services/orders.service.js";
import { requireAuth } from "../middleware/auth.middleware.js";

const router = Router();

// All routes require authentication
router.use(requireAuth);

// Get user's order history
router.get("/", async (req, res, next) => {
    try {
        const userId = (req as any).user.id;
        const orders = await ordersService.getUserOrders(userId);
        res.json(orders);
    } catch (error) {
        next(error);
    }
});

// Get single order details
router.get("/:id", async (req, res, next) => {
    try {
        const order = await ordersService.getOrderById(req.params.id);
        if (!order) {
            return res.status(404).json({ error: "Order not found" });
        }
        res.json(order);
    } catch (error) {
        next(error);
    }
});

// Create new order
router.post("/", async (req, res, next) => {
    try {
        const userId = (req as any).user.id;
        const order = await ordersService.createOrder({
            userId,
            pharmacyId: req.body.pharmacyId,
            prescriptionId: req.body.prescriptionId,
            items: req.body.items,
            subtotal: req.body.subtotal,
            deliveryFee: req.body.deliveryFee || 10000,
            serviceFee: req.body.serviceFee || 2000,
            total: req.body.total,
            paymentMethod: req.body.paymentMethod || "wallet",
        });
        res.status(201).json(order);
    } catch (error) {
        next(error);
    }
});

// Update order status
router.patch("/:id/status", async (req, res, next) => {
    try {
        const updated = await ordersService.updateOrderStatus(
            req.params.id,
            req.body.status
        );
        res.json(updated);
    } catch (error) {
        next(error);
    }
});

export default router;
