/**
 * Drop all tables script
 * Run this before db:push to reset the database
 */
import { client, db } from "./index.js";
import { sql } from "drizzle-orm";

async function dropAllTables() {
    console.log("🗑️  Dropping all tables...");

    try {
        // Drop all tables in correct order (respecting foreign keys)
        await db.execute(sql`DROP TABLE IF EXISTS medicine_reminders CASCADE`);
        await db.execute(sql`DROP TABLE IF EXISTS control_schedules CASCADE`);
        await db.execute(sql`DROP TABLE IF EXISTS notifications CASCADE`);
        await db.execute(sql`DROP TABLE IF EXISTS transactions CASCADE`);
        await db.execute(sql`DROP TABLE IF EXISTS user_wallets CASCADE`);
        await db.execute(sql`DROP TABLE IF EXISTS medicine_order_items CASCADE`);
        await db.execute(sql`DROP TABLE IF EXISTS medicine_orders CASCADE`);
        await db.execute(sql`DROP TABLE IF EXISTS prescription_items CASCADE`);
        await db.execute(sql`DROP TABLE IF EXISTS prescriptions CASCADE`);
        await db.execute(sql`DROP TABLE IF EXISTS consultation_messages CASCADE`);
        await db.execute(sql`DROP TABLE IF EXISTS consultations CASCADE`);
        await db.execute(sql`DROP TABLE IF EXISTS appointments CASCADE`);
        await db.execute(sql`DROP TABLE IF EXISTS lab_bookings CASCADE`);
        await db.execute(sql`DROP TABLE IF EXISTS lab_test_includes CASCADE`);
        await db.execute(sql`DROP TABLE IF EXISTS lab_tests CASCADE`);
        await db.execute(sql`DROP TABLE IF EXISTS doctor_schedules CASCADE`);
        await db.execute(sql`DROP TABLE IF EXISTS doctor_reviews CASCADE`);
        await db.execute(sql`DROP TABLE IF EXISTS doctors CASCADE`);
        await db.execute(sql`DROP TABLE IF EXISTS hospital_facilities CASCADE`);
        await db.execute(sql`DROP TABLE IF EXISTS hospitals CASCADE`);
        await db.execute(sql`DROP TABLE IF EXISTS medicines CASCADE`);
        await db.execute(sql`DROP TABLE IF EXISTS pharmacies CASCADE`);
        await db.execute(sql`DROP TABLE IF EXISTS articles CASCADE`);
        await db.execute(sql`DROP TABLE IF EXISTS payment_methods CASCADE`);
        await db.execute(sql`DROP TABLE IF EXISTS verifications CASCADE`);
        await db.execute(sql`DROP TABLE IF EXISTS accounts CASCADE`);
        await db.execute(sql`DROP TABLE IF EXISTS sessions CASCADE`);
        await db.execute(sql`DROP TABLE IF EXISTS user_allergies CASCADE`);
        await db.execute(sql`DROP TABLE IF EXISTS users CASCADE`);

        console.log("✅ All tables dropped successfully!");
    } catch (error) {
        console.error("❌ Drop failed:", error);
        throw error;
    } finally {
        await client.end();
    }
}

dropAllTables();
