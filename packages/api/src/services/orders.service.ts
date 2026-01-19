/**
 * Orders Service
 * Business logic for medicine orders
 */
import { db } from "../db/index.js";
import { medicineOrders, medicineOrderItems, pharmacies, medicines } from "../db/schema/index.js";
import { eq, desc } from "drizzle-orm";

// Generate simple order ID
function generateOrderId(): string {
    const timestamp = Date.now().toString().slice(-6);
    return `ORD${timestamp}`;
}

function generateOrderItemId(): string {
    const timestamp = Date.now().toString().slice(-6);
    const random = Math.random().toString(36).substring(2, 5).toUpperCase();
    return `ORI${random}${timestamp.slice(-3)}`;
}

export const ordersService = {
    // Get all orders for a user
    async getUserOrders(userId: string) {
        const orders = await db
            .select({
                id: medicineOrders.id,
                pharmacyId: medicineOrders.pharmacyId,
                pharmacyName: pharmacies.name,
                pharmacyLocation: pharmacies.location,
                prescriptionId: medicineOrders.prescriptionId,
                subtotal: medicineOrders.subtotal,
                deliveryFee: medicineOrders.deliveryFee,
                serviceFee: medicineOrders.serviceFee,
                total: medicineOrders.total,
                status: medicineOrders.status,
                paymentMethod: medicineOrders.paymentMethod,
                createdAt: medicineOrders.createdAt,
            })
            .from(medicineOrders)
            .leftJoin(pharmacies, eq(medicineOrders.pharmacyId, pharmacies.id))
            .where(eq(medicineOrders.userId, userId))
            .orderBy(desc(medicineOrders.createdAt));

        // Get items for each order
        const ordersWithItems = await Promise.all(
            orders.map(async (order) => {
                const items = await db
                    .select({
                        id: medicineOrderItems.id,
                        medicineId: medicineOrderItems.medicineId,
                        medicineName: medicines.name,
                        quantity: medicineOrderItems.quantity,
                        price: medicineOrderItems.price,
                    })
                    .from(medicineOrderItems)
                    .leftJoin(medicines, eq(medicineOrderItems.medicineId, medicines.id))
                    .where(eq(medicineOrderItems.orderId, order.id));

                return { ...order, items };
            })
        );

        return ordersWithItems;
    },

    // Get single order by ID
    async getOrderById(orderId: string) {
        const order = await db
            .select()
            .from(medicineOrders)
            .leftJoin(pharmacies, eq(medicineOrders.pharmacyId, pharmacies.id))
            .where(eq(medicineOrders.id, orderId))
            .limit(1);

        if (order.length === 0) return null;

        const items = await db
            .select({
                id: medicineOrderItems.id,
                medicineId: medicineOrderItems.medicineId,
                medicineName: medicines.name,
                quantity: medicineOrderItems.quantity,
                price: medicineOrderItems.price,
            })
            .from(medicineOrderItems)
            .leftJoin(medicines, eq(medicineOrderItems.medicineId, medicines.id))
            .where(eq(medicineOrderItems.orderId, orderId));

        return { ...order[0], items };
    },

    // Create new order
    async createOrder(data: {
        userId: string;
        pharmacyId?: string;
        prescriptionId?: string;
        items: { medicineId: string; quantity: number; price: number }[];
        subtotal: number;
        deliveryFee: number;
        serviceFee: number;
        total: number;
        paymentMethod: string;
    }) {
        const orderId = generateOrderId();

        // Create order
        await db.insert(medicineOrders).values({
            id: orderId,
            userId: data.userId,
            pharmacyId: data.pharmacyId,
            prescriptionId: data.prescriptionId,
            subtotal: data.subtotal,
            deliveryFee: data.deliveryFee,
            serviceFee: data.serviceFee,
            total: data.total,
            paymentMethod: data.paymentMethod,
            status: "pending",
        });

        // Create order items
        for (const item of data.items) {
            await db.insert(medicineOrderItems).values({
                id: generateOrderItemId(),
                orderId,
                medicineId: item.medicineId,
                quantity: item.quantity,
                price: item.price,
            });
        }

        return { id: orderId };
    },

    // Update order status
    async updateOrderStatus(orderId: string, status: string) {
        await db
            .update(medicineOrders)
            .set({ status })
            .where(eq(medicineOrders.id, orderId));

        return { id: orderId, status };
    },
};
