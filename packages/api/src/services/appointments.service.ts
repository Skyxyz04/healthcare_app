import { db } from "../db/index.js";
import { eq, desc } from "drizzle-orm";
import { appointments } from "../db/schema/index.js";

export const appointmentsService = {
    // Create appointment
    async create(
        userId: string,
        data: {
            doctorId: string;
            scheduledDate: string;
            scheduledTime: string;
            notes?: string;
        }
    ) {
        const appointmentId = `APT${Date.now()}`;
        const [appointment] = await db
            .insert(appointments)
            .values({
                id: appointmentId,
                userId,
                doctorId: data.doctorId,
                scheduledDate: data.scheduledDate,
                scheduledTime: data.scheduledTime,
                notes: data.notes,
                status: "pending",
            })
            .returning();

        return appointment;
    },

    // Get user appointments
    async getUserAppointments(userId: string) {
        return db.query.appointments.findMany({
            where: eq(appointments.userId, userId),
            orderBy: desc(appointments.scheduledDate),
        });
    },

    // Get appointment by ID
    async getById(id: string) {
        return db.query.appointments.findFirst({
            where: eq(appointments.id, id),
        });
    },

    // Update appointment status
    async updateStatus(
        id: string,
        status: "pending" | "confirmed" | "completed" | "cancelled"
    ) {
        const [updated] = await db
            .update(appointments)
            .set({ status })
            .where(eq(appointments.id, id))
            .returning();

        return updated;
    },

    // Cancel appointment
    async cancel(id: string) {
        return this.updateStatus(id, "cancelled");
    },
};

