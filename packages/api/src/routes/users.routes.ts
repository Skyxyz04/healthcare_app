import { Router } from "express";
import { usersService } from "../services/users.service";
import { requireAuth } from "../middleware/auth.middleware";

const router = Router();

// ============================================
// Auth Routes (Public)
// ============================================

// Register new user
router.post("/register", async (req, res, next) => {
    try {
        const { name, phone, password } = req.body;

        if (!name || !phone) {
            return res.status(400).json({ error: "Nama dan nomor telepon wajib diisi" });
        }

        if (!password) {
            return res.status(400).json({ error: "Password wajib diisi" });
        }

        if (password.length < 6) {
            return res.status(400).json({ error: "Password minimal 6 karakter" });
        }

        const result = await usersService.register({ name, phone, password });

        if (result.error) {
            return res.status(400).json({ error: result.error });
        }

        res.status(201).json({
            message: "Registrasi berhasil",
            user: result.user
        });
    } catch (error) {
        next(error);
    }
});

// Login by phone
router.post("/login", async (req, res, next) => {
    try {
        const { phone, password } = req.body;

        if (!phone) {
            return res.status(400).json({ error: "Nomor telepon wajib diisi" });
        }

        if (!password) {
            return res.status(400).json({ error: "Password wajib diisi" });
        }

        const result = await usersService.loginByPhone(phone, password);

        if (result.error) {
            return res.status(401).json({ error: result.error });
        }

        res.json({
            message: "Login berhasil",
            user: result.user
        });
    } catch (error) {
        next(error);
    }
});

// ============================================
// Admin Routes (Public for now - add admin auth later)
// ============================================

// List all users (for admin dashboard)
router.get("/", async (req, res, next) => {
    try {
        const users = await usersService.listAll({
            search: req.query.search as string,
            limit: req.query.limit ? Number(req.query.limit) : 20,
            offset: req.query.offset ? Number(req.query.offset) : 0,
        });

        res.json(users);
    } catch (error) {
        next(error);
    }
});

// Get user by ID (for admin to view user details)
// Note: Must be before /me routes to avoid conflict
router.get("/profile/:id", async (req, res, next) => {
    try {
        const user = await usersService.getById(req.params.id);

        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }

        res.json(user);
    } catch (error) {
        next(error);
    }
});

// ============================================
// Authenticated User Routes
// ============================================

// Get current user profile
router.get("/me", requireAuth, async (req, res, next) => {
    try {
        const userId = (req as any).user.id;
        const profile = await usersService.getProfile(userId);

        if (!profile) {
            return res.status(404).json({ error: "User not found" });
        }

        res.json(profile);
    } catch (error) {
        next(error);
    }
});

// Update current user profile
router.patch("/me", requireAuth, async (req, res, next) => {
    try {
        const userId = (req as any).user.id;
        const updated = await usersService.updateProfile(userId, req.body);
        res.json(updated);
    } catch (error) {
        next(error);
    }
});

// Get user allergies
router.get("/me/allergies", requireAuth, async (req, res, next) => {
    try {
        const userId = (req as any).user.id;
        const allergies = await usersService.getAllergies(userId);
        res.json(allergies);
    } catch (error) {
        next(error);
    }
});

// Add allergy
router.post("/me/allergies", requireAuth, async (req, res, next) => {
    try {
        const userId = (req as any).user.id;
        const { allergy } = req.body;

        if (!allergy) {
            return res.status(400).json({ error: "Allergy is required" });
        }

        const created = await usersService.addAllergy(userId, allergy);
        res.status(201).json(created);
    } catch (error) {
        next(error);
    }
});

// Remove allergy
router.delete("/me/allergies/:id", requireAuth, async (req, res, next) => {
    try {
        const userId = (req as any).user.id;
        await usersService.removeAllergy(userId, req.params.id);
        res.status(204).send();
    } catch (error) {
        next(error);
    }
});

export default router;
