import { db } from "../db/index.js";
import { eq, desc, sql } from "drizzle-orm";
import { transactions, paymentMethods } from "../db/schema/index.js";


export const walletService = {
    // Get user balance
    async getBalance(userId: string) {
        const result = await db
            .select({
                balance: sql<number>`COALESCE(SUM(${transactions.amount}), 0)`,
            })
            .from(transactions)
            .where(eq(transactions.userId, userId));

        return result[0]?.balance ?? 0;
    },

    // Get transactions
    async getTransactions(userId: string, limit = 20) {
        return db.query.transactions.findMany({
            where: eq(transactions.userId, userId),
            orderBy: desc(transactions.createdAt),
            limit,
        });
    },

    // Top up
    async topUp(userId: string, amount: number) {
        const txnId = `TRX${Date.now()}`;
        const [transaction] = await db
            .insert(transactions)
            .values({
                id: txnId,
                userId,
                description: "Top Up Saldo",
                amount,
                type: "topup",
                status: "completed",
                referenceType: "topup",
            })
            .returning();

        return transaction;
    },

    // Debit (for payments)
    async debit(
        userId: string,
        data: {
            description: string;
            amount: number;
            referenceType: string;
            referenceId?: string;
        }
    ) {
        const txnId = `TRX${Date.now()}`;
        const [transaction] = await db
            .insert(transactions)
            .values({
                id: txnId,
                userId,
                description: data.description,
                amount: -Math.abs(data.amount), // Ensure negative
                type: "payment",
                status: "completed",
                referenceType: data.referenceType,
                referenceId: data.referenceId,
            })
            .returning();

        return transaction;
    },

    // Get all available payment methods (global, not user-specific)
    async getPaymentMethods() {
        return db.query.paymentMethods.findMany({
            where: eq(paymentMethods.isActive, true),
        });
    },

    // Remove payment method (admin only)
    async removePaymentMethod(id: string) {
        await db.delete(paymentMethods).where(eq(paymentMethods.id, id));
    },
};
