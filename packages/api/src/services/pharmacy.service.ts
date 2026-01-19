import { db } from "../db/index.js";
import { eq, ilike, and, desc } from "drizzle-orm";
import {
    medicines,
    pharmacies,
    medicineOrders,
    medicineOrderItems,
} from "../db/schema/index.js";

export const pharmacyService = {
    // List products
    async listProducts(options: {
        category?: string;
        search?: string;
        limit?: number;
        offset?: number;
    }) {
        const { category, search, limit = 20, offset = 0 } = options;

        const conditions = [];

        if (category && category !== "Semua") {
            conditions.push(eq(medicines.category, category));
        }
        if (search) {
            conditions.push(ilike(medicines.name, `%${search}%`));
        }

        return db.query.medicines.findMany({
            where: conditions.length > 0 ? and(...conditions) : undefined,
            orderBy: desc(medicines.soldCount),
            limit,
            offset,
        });
    },

    // Get product by ID
    async getProductById(id: string) {
        return db.query.medicines.findFirst({
            where: eq(medicines.id, id),
        });
    },

    // Get categories
    async getCategories() {
        const products = await db.query.medicines.findMany({
            columns: { category: true },
        });

        return [...new Set(products.map((p) => p.category))];
    },

    // List pharmacies
    async listPharmacies() {
        return db.query.pharmacies.findMany({
            where: eq(pharmacies.isOpen, true),
        });
    },

    // Create order
    async createOrder(
        userId: string,
        data: {
            pharmacyId: string;
            prescriptionId?: string;
            items: { medicineId: string; quantity: number; price: number }[];
            subtotal: number;
            deliveryFee: number;
            serviceFee: number;
            total: number;
        }
    ) {
        const orderId = `ORD${Date.now()}`;
        const [order] = await db
            .insert(medicineOrders)
            .values({
                id: orderId,
                userId,
                pharmacyId: data.pharmacyId,
                prescriptionId: data.prescriptionId,
                subtotal: data.subtotal,
                deliveryFee: data.deliveryFee,
                serviceFee: data.serviceFee,
                total: data.total,
            })
            .returning();

        // Insert order items
        await db.insert(medicineOrderItems).values(
            data.items.map((item, index) => ({
                id: `ORI${Date.now()}${index}`,
                orderId: order.id,
                medicineId: item.medicineId,
                quantity: item.quantity,
                price: item.price,
            }))
        );

        return order;
    },

    // Get user orders
    async getUserOrders(userId: string) {
        return db.query.medicineOrders.findMany({
            where: eq(medicineOrders.userId, userId),
            orderBy: desc(medicineOrders.createdAt),
        });
    },
};
