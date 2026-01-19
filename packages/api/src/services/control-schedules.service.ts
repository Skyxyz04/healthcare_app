/**
 * Control Schedules Service
 * Business logic for follow-up doctor appointments
 */
import { db } from "../db/index.js";
import { controlSchedules, doctors, hospitals } from "../db/schema/index.js";
import { eq, desc } from "drizzle-orm";

// Generate simple schedule ID
function generateScheduleId(): string {
    const timestamp = Date.now().toString().slice(-6);
    return `CS${timestamp}`;
}

export const controlSchedulesService = {
    // Get all schedules for a user
    async getUserSchedules(userId: string) {
        const schedules = await db
            .select({
                id: controlSchedules.id,
                doctorId: controlSchedules.doctorId,
                doctorName: doctors.name,
                doctorSpecialization: doctors.specialization,
                doctorImage: doctors.image,
                hospitalName: hospitals.name,
                scheduledDate: controlSchedules.scheduledDate,
                scheduledTime: controlSchedules.scheduledTime,
                status: controlSchedules.status,
                notes: controlSchedules.notes,
                createdAt: controlSchedules.createdAt,
            })
            .from(controlSchedules)
            .leftJoin(doctors, eq(controlSchedules.doctorId, doctors.id))
            .leftJoin(hospitals, eq(doctors.hospitalId, hospitals.id))
            .where(eq(controlSchedules.userId, userId))
            .orderBy(desc(controlSchedules.scheduledDate));

        return schedules;
    },

    // Get single schedule by ID
    async getScheduleById(scheduleId: string) {
        const schedule = await db
            .select({
                id: controlSchedules.id,
                doctorId: controlSchedules.doctorId,
                doctorName: doctors.name,
                doctorSpecialization: doctors.specialization,
                doctorImage: doctors.image,
                hospitalName: hospitals.name,
                scheduledDate: controlSchedules.scheduledDate,
                scheduledTime: controlSchedules.scheduledTime,
                status: controlSchedules.status,
                notes: controlSchedules.notes,
                createdAt: controlSchedules.createdAt,
            })
            .from(controlSchedules)
            .leftJoin(doctors, eq(controlSchedules.doctorId, doctors.id))
            .leftJoin(hospitals, eq(doctors.hospitalId, hospitals.id))
            .where(eq(controlSchedules.id, scheduleId))
            .limit(1);

        return schedule[0] || null;
    },

    // Create new control schedule
    async createSchedule(data: {
        userId: string;
        doctorId: string;
        scheduledDate: string;
        scheduledTime?: string;
        notes?: string;
    }) {
        const scheduleId = generateScheduleId();

        await db.insert(controlSchedules).values({
            id: scheduleId,
            userId: data.userId,
            doctorId: data.doctorId,
            scheduledDate: data.scheduledDate,
            scheduledTime: data.scheduledTime,
            notes: data.notes,
            status: "pending",
        });

        return { id: scheduleId };
    },

    // Update schedule status
    async updateStatus(scheduleId: string, status: string) {
        await db
            .update(controlSchedules)
            .set({ status })
            .where(eq(controlSchedules.id, scheduleId));

        return { id: scheduleId, status };
    },
};
