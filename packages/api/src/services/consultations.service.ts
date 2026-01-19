import { db } from "../db/index.js";
import { eq, desc } from "drizzle-orm";
import {
    consultations,
    consultationMessages,
    appointments,
} from "../db/schema/index.js";

export const consultationsService = {
    // Start consultation (for a user with a doctor)
    async start(data: { userId: string; doctorId: string }) {
        const consultationId = `CNS${Date.now()}`;
        // Create consultation
        const [consultation] = await db
            .insert(consultations)
            .values({
                id: consultationId,
                userId: data.userId,
                doctorId: data.doctorId,
                status: "ongoing",
                startTime: new Date(),
            })
            .returning();

        // Add system message
        const messageId = `MSG${Date.now()}`;
        await db.insert(consultationMessages).values({
            id: messageId,
            consultationId: consultation.id,
            senderId: "system",
            senderType: "system",
            message: "Konsultasi dimulai. Harap sopan dan jelas.",
        });

        return consultation;
    },

    // Get consultation by ID
    async getById(id: string) {
        return db.query.consultations.findFirst({
            where: eq(consultations.id, id),
        });
    },

    // Get user consultations
    async getUserConsultations(userId: string) {
        return db.query.consultations.findMany({
            where: eq(consultations.userId, userId),
            orderBy: desc(consultations.createdAt),
        });
    },

    // Get messages
    async getMessages(consultationId: string) {
        return db.query.consultationMessages.findMany({
            where: eq(consultationMessages.consultationId, consultationId),
            orderBy: consultationMessages.createdAt,
        });
    },

    // Send message
    async sendMessage(
        consultationId: string,
        senderId: string,
        senderType: "doctor" | "patient",
        message: string
    ) {
        const messageId = `MSG${Date.now()}`;
        const [msg] = await db
            .insert(consultationMessages)
            .values({
                id: messageId,
                consultationId,
                senderId,
                senderType,
                message,
            })
            .returning();

        return msg;
    },

    // End consultation
    async end(
        id: string,
        data: { diagnosis?: string; notes?: string }
    ) {
        const [updated] = await db
            .update(consultations)
            .set({
                status: "completed",
                endTime: new Date(),
                diagnosis: data.diagnosis,
                notes: data.notes,
            })
            .where(eq(consultations.id, id))
            .returning();

        return updated;
    },
};

