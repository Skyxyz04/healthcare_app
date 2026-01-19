/**
 * Reminders Service
 * Business logic for medicine reminders
 */
import { db } from "../db/index.js";
import { medicineReminders } from "../db/schema/index.js";
import { eq, and } from "drizzle-orm";

// Generate simple reminder ID
function generateReminderId(): string {
    const timestamp = Date.now().toString().slice(-6);
    return `MR${timestamp}`;
}

export const remindersService = {
    // Get reminders for a user on a specific date
    async getUserReminders(userId: string, date: string) {
        const reminders = await db
            .select()
            .from(medicineReminders)
            .where(
                and(
                    eq(medicineReminders.userId, userId),
                    eq(medicineReminders.reminderDate, date)
                )
            )
            .orderBy(medicineReminders.scheduledTime);

        return reminders;
    },

    // Mark reminder as taken
    async markAsTaken(reminderId: string) {
        await db
            .update(medicineReminders)
            .set({
                taken: true,
                takenAt: new Date()
            })
            .where(eq(medicineReminders.id, reminderId));

        return { id: reminderId, taken: true };
    },

    // Mark reminder as not taken
    async markAsUntaken(reminderId: string) {
        await db
            .update(medicineReminders)
            .set({
                taken: false,
                takenAt: null
            })
            .where(eq(medicineReminders.id, reminderId));

        return { id: reminderId, taken: false };
    },

    // Create a new reminder
    async createReminder(data: {
        userId: string;
        prescriptionItemId?: string;
        medicineName: string;
        dosage: string;
        scheduledTime: string;
        reminderDate: string;
    }) {
        const reminderId = generateReminderId();

        await db.insert(medicineReminders).values({
            id: reminderId,
            userId: data.userId,
            prescriptionItemId: data.prescriptionItemId,
            medicineName: data.medicineName,
            dosage: data.dosage,
            scheduledTime: data.scheduledTime,
            reminderDate: data.reminderDate,
            taken: false,
        });

        return { id: reminderId };
    },
};
