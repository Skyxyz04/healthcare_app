import { Router } from "express";
import { articlesService } from "../services/articles.service.js";

const router = Router();

// List articles (public)
router.get("/", async (req, res, next) => {
    try {
        const articles = await articlesService.list({
            category: req.query.category as string,
            search: req.query.search as string,
            limit: req.query.limit ? Number(req.query.limit) : 20,
            offset: req.query.offset ? Number(req.query.offset) : 0,
        });

        res.json(articles);
    } catch (error) {
        next(error);
    }
});

// Get categories (public)
router.get("/categories", async (req, res, next) => {
    try {
        const categories = await articlesService.getCategories();
        res.json(categories);
    } catch (error) {
        next(error);
    }
});

// Get article by ID (public)
router.get("/:id", async (req, res, next) => {
    try {
        const article = await articlesService.getById(req.params.id);

        if (!article) {
            return res.status(404).json({ error: "Article not found" });
        }

        res.json(article);
    } catch (error) {
        next(error);
    }
});

export default router;
