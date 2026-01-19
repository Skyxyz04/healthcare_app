import { db } from "../db/index.js";
import { eq, ilike, and, desc } from "drizzle-orm";
import { articles } from "../db/schema/index.js";

export const articlesService = {
    // List articles
    async list(options: {
        category?: string;
        search?: string;
        limit?: number;
        offset?: number;
    }) {
        const { category, search, limit = 20, offset = 0 } = options;

        const conditions = [];

        if (category) {
            conditions.push(eq(articles.category, category));
        }
        if (search) {
            conditions.push(ilike(articles.title, `%${search}%`));
        }

        return db.query.articles.findMany({
            where: conditions.length > 0 ? and(...conditions) : undefined,
            orderBy: desc(articles.createdAt),
            limit,
            offset,
        });
    },

    // Get article by ID
    async getById(id: string) {
        return db.query.articles.findFirst({
            where: eq(articles.id, id),
        });
    },

    // Get categories
    async getCategories() {
        const allArticles = await db.query.articles.findMany({
            columns: { category: true },
        });

        return [...new Set(allArticles.map((a) => a.category))];
    },
};

