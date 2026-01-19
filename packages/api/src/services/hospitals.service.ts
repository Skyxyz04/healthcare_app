import { db } from "../db/index.js";
import { eq, ilike, and } from "drizzle-orm";
import { hospitals, hospitalFacilities } from "../db/schema/index.js";

export const hospitalsService = {
    // List hospitals
    async list(options: {
        search?: string;
        city?: string;
        limit?: number;
        offset?: number;
    }) {
        const { search, city, limit = 20, offset = 0 } = options;

        const conditions = [];

        if (search) {
            conditions.push(ilike(hospitals.name, `%${search}%`));
        }
        if (city) {
            conditions.push(eq(hospitals.city, city));
        }

        const result = await db.query.hospitals.findMany({
            where: conditions.length > 0 ? and(...conditions) : undefined,
            limit,
            offset,
        });

        // Fetch facilities for each hospital
        const withFacilities = await Promise.all(
            result.map(async (hospital) => {
                const facilities = await db.query.hospitalFacilities.findMany({
                    where: eq(hospitalFacilities.hospitalId, hospital.id),
                });
                return {
                    ...hospital,
                    facilities: facilities.map((f) => f.name),
                };
            })
        );

        return withFacilities;
    },

    // Get hospital by ID
    async getById(id: string) {
        const hospital = await db.query.hospitals.findFirst({
            where: eq(hospitals.id, id),
        });

        if (!hospital) {
            return null;
        }

        const facilities = await db.query.hospitalFacilities.findMany({
            where: eq(hospitalFacilities.hospitalId, id),
        });

        return {
            ...hospital,
            facilities: facilities.map((f) => f.name),
        };
    },
};
