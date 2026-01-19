import { Router } from "express";
import { walletService } from "../services/wallet.service.js";
import { requireAuth } from "../middleware/auth.middleware.js";

const router = Router();

// All routes require authentication
router.use(requireAuth);

// Get balance
router.get("/balance", async (req, res, next) => {
    try {
        const userId = (req as any).user.id;
        const balance = await walletService.getBalance(userId);
        res.json({ balance });
    } catch (error) {
        next(error);
    }
});

// Get transactions
router.get("/transactions", async (req, res, next) => {
    try {
        const userId = (req as any).user.id;
        const limit = req.query.limit ? Number(req.query.limit) : 20;
        const transactions = await walletService.getTransactions(userId, limit);
        res.json(transactions);
    } catch (error) {
        next(error);
    }
});

// Top up
router.post("/topup", async (req, res, next) => {
    try {
        const userId = (req as any).user.id;
        const { amount } = req.body;

        if (!amount || amount <= 0) {
            return res.status(400).json({ error: "Valid amount is required" });
        }

        const transaction = await walletService.topUp(userId, amount);
        res.status(201).json(transaction);
    } catch (error) {
        next(error);
    }
});

// Get payment methods (global list of available payment methods)
router.get("/payment-methods", async (req, res, next) => {
    try {
        const methods = await walletService.getPaymentMethods();
        res.json(methods);
    } catch (error) {
        next(error);
    }
});

// Remove payment method (admin only)
router.delete("/payment-methods/:id", async (req, res, next) => {
    try {
        await walletService.removePaymentMethod(req.params.id);
        res.status(204).send();
    } catch (error) {
        next(error);
    }
});

export default router;

