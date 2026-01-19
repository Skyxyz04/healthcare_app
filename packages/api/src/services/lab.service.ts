import { db } from "../db/index.js";
import { eq, ilike, and, desc } from "drizzle-orm";
import { labTests, labTestIncludes, labBookings } from "../db/schema/index.js";

export const labService = {
    // List lab tests
    async listTests(options: {
        category?: string;
        search?: string;
        limit?: number;
        offset?: number;
    }) {
        const { category, search, limit = 20, offset = 0 } = options;

        const conditions = [];

        if (category && category !== "Semua") {
            conditions.push(eq(labTests.category, category));
        }
        if (search) {
            conditions.push(ilike(labTests.name, `%${search}%`));
        }

        const result = await db.query.labTests.findMany({
            where: conditions.length > 0 ? and(...conditions) : undefined,
            orderBy: desc(labTests.isPopular),
            limit,
            offset,
        });

        // Fetch includes for each test
        const withIncludes = await Promise.all(
            result.map(async (test) => {
                const includes = await db.query.labTestIncludes.findMany({
                    where: eq(labTestIncludes.labTestId, test.id),
                });
                return {
                    ...test,
                    includes: includes.map((i) => i.name),
                };
            })
        );

        return withIncludes;
    },

    // Get lab test by ID
    async getTestById(id: string) {
        const test = await db.query.labTests.findFirst({
            where: eq(labTests.id, id),
        });

        if (!test) {
            return null;
        }

        const includes = await db.query.labTestIncludes.findMany({
            where: eq(labTestIncludes.labTestId, id),
        });

        return {
            ...test,
            includes: includes.map((i) => i.name),
        };
    },

    // Get categories
    async getCategories() {
        const tests = await db.query.labTests.findMany({
            columns: { category: true },
        });

        const categories = [...new Set(tests.map((t) => t.category))];
        return categories;
    },

    // Create booking
    async createBooking(
        userId: string,
        data: {
            labTestId: string;
            scheduledDate: string;
            scheduledTime?: string;
            price: number;
        }
    ) {
        const bookingId = `LBK${Date.now()}`;
        const [booking] = await db
            .insert(labBookings)
            .values({
                id: bookingId,
                userId,
                labTestId: data.labTestId,
                scheduledDate: data.scheduledDate,
                scheduledTime: data.scheduledTime,
                price: data.price,
            })
            .returning();

        return booking;
    },

    // Get user bookings
    async getUserBookings(userId: string) {
        return db.query.labBookings.findMany({
            where: eq(labBookings.userId, userId),
            orderBy: desc(labBookings.createdAt),
        });
    },
};
