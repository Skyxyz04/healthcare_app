import { db } from "../db/index.js";
import { eq, ilike, and, gte, sql, desc, asc } from "drizzle-orm";
import {
    doctors,
    doctorSchedules,
    doctorReviews,
    hospitals,
} from "../db/schema/index.js";

export const doctorsService = {
    // List doctors with filters
    async list(options: {
        hospitalId?: string;
        specialty?: string;
        minRating?: number;
        maxPrice?: number;
        search?: string;
        sortBy?: "rating" | "price" | "name";
        sortOrder?: "asc" | "desc";
        limit?: number;
        offset?: number;
    }) {
        const {
            hospitalId,
            specialty,
            minRating,
            maxPrice,
            search,
            sortBy = "rating",
            sortOrder = "desc",
            limit = 20,
            offset = 0,
        } = options;

        const conditions = [];

        if (hospitalId) {
            conditions.push(eq(doctors.hospitalId, hospitalId));
        }
        if (specialty) {
            conditions.push(ilike(doctors.specialization, `%${specialty}%`));
        }
        if (minRating) {
            conditions.push(gte(doctors.rating, String(minRating)));
        }
        if (maxPrice) {
            conditions.push(gte(sql`${maxPrice}`, doctors.consultationFee));
        }
        if (search) {
            conditions.push(ilike(doctors.name, `%${search}%`));
        }

        const orderColumn =
            sortBy === "rating"
                ? doctors.rating
                : sortBy === "price"
                    ? doctors.consultationFee
                    : doctors.name;

        const orderFn = sortOrder === "asc" ? asc : desc;

        const result = await db.query.doctors.findMany({
            where: conditions.length > 0 ? and(...conditions) : undefined,
            orderBy: orderFn(orderColumn),
            limit,
            offset,
            with: {
                // Load hospital relation if defined
            },
        });

        return result;
    },

    // Get doctor by ID with schedules and reviews
    async getById(id: string) {
        const doctor = await db.query.doctors.findFirst({
            where: eq(doctors.id, id),
        });

        if (!doctor) {
            return null;
        }

        const schedules = await db.query.doctorSchedules.findMany({
            where: eq(doctorSchedules.doctorId, id),
        });

        const reviews = await db.query.doctorReviews.findMany({
            where: eq(doctorReviews.doctorId, id),
            orderBy: desc(doctorReviews.createdAt),
            limit: 10,
        });

        let hospital = null;
        if (doctor.hospitalId) {
            hospital = await db.query.hospitals.findFirst({
                where: eq(hospitals.id, doctor.hospitalId),
            });
        }

        return {
            ...doctor,
            hospital,
            schedules,
            reviews,
        };
    },

    // Add review
    async addReview(
        doctorId: string,
        userId: string,
        data: { rating: number; comment?: string }
    ) {
        const reviewId = `DRV${Date.now()}`;
        const [review] = await db
            .insert(doctorReviews)
            .values({
                id: reviewId,
                doctorId,
                userId,
                rating: data.rating,
                comment: data.comment,
            })
            .returning();

        // Update doctor rating
        const allReviews = await db.query.doctorReviews.findMany({
            where: eq(doctorReviews.doctorId, doctorId),
        });

        const avgRating =
            allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length;

        await db
            .update(doctors)
            .set({
                rating: String(avgRating.toFixed(1)),
                reviewCount: allReviews.length,
            })
            .where(eq(doctors.id, doctorId));

        return review;
    },
};
