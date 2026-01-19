import { db } from "../db/index";
import { eq, ilike, desc, or, sql, and } from "drizzle-orm";
import { users, userAllergies, accounts } from "../db/schema/index";
import type { Session } from "../lib/auth";
import bcrypt from "bcrypt";

const SALT_ROUNDS = 10;

export const usersService = {
    // Register new user with password
    async register(data: {
        name: string;
        phone: string;
        email?: string;
        password: string;
    }) {
        // Check if phone already exists
        const existingUser = await db.query.users.findFirst({
            where: ilike(users.phone, `%${data.phone.replace(/\D/g, '').slice(-9)}%`),
        });

        if (existingUser) {
            return { error: "Nomor telepon sudah terdaftar", user: null };
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(data.password, SALT_ROUNDS);

        // Create user
        const [newUser] = await db
            .insert(users)
            .values({
                name: data.name,
                phone: data.phone,
                email: data.email || `${data.name.toLowerCase().replace(/\s/g, '.')}@anugerahsehat.local`,
                emailVerified: false,
            })
            .returning();

        // Create account with hashed password (Better Auth compatible)
        await db.insert(accounts).values({
            userId: newUser.id,
            accountId: newUser.id,
            providerId: "credential",
            password: hashedPassword,
        });

        return { error: null, user: newUser };
    },

    // Login by phone with password verification
    async loginByPhone(phone: string, password: string) {
        // Normalize phone number (remove all non-digits, take last 9-10 digits)
        const phoneDigits = phone.replace(/\D/g, '');
        const phoneSearch = phoneDigits.slice(-9);

        const user = await db.query.users.findFirst({
            where: sql`REPLACE(${users.phone}, '-', '') LIKE ${'%' + phoneSearch + '%'}`,
        });

        if (!user) {
            return { error: "Nomor telepon tidak ditemukan", user: null };
        }

        // Get account with password
        const account = await db.query.accounts.findFirst({
            where: and(
                eq(accounts.userId, user.id),
                eq(accounts.providerId, "credential")
            ),
        });

        if (!account || !account.password) {
            return { error: "Akun tidak memiliki password. Silakan daftar ulang.", user: null };
        }

        // Verify password
        const isPasswordValid = await bcrypt.compare(password, account.password);
        if (!isPasswordValid) {
            return { error: "Password salah", user: null };
        }

        // Get allergies
        const allergies = await db.query.userAllergies.findMany({
            where: eq(userAllergies.userId, user.id),
        });

        return {
            error: null,
            user: {
                ...user,
                allergies: allergies.map((a: { allergy: string }) => a.allergy),
            },
        };
    },

    // List all users (for admin)
    async listAll(options: {
        search?: string;
        limit?: number;
        offset?: number;
    } = {}) {
        const { search, limit = 20, offset = 0 } = options;

        const allUsers = await db.query.users.findMany({
            where: search ? ilike(users.name, `%${search}%`) : undefined,
            orderBy: desc(users.createdAt),
            limit,
            offset,
        });

        return allUsers.map(user => ({
            id: user.id,
            email: user.email,
            name: user.name,
            phone: user.phone,
            gender: user.gender,
            bloodType: user.bloodType,
            birthDate: user.birthDate,
            emailVerified: user.emailVerified,
            createdAt: user.createdAt,
        }));
    },

    // Get user by ID (for admin)
    async getById(userId: string) {
        const user = await db.query.users.findFirst({
            where: eq(users.id, userId),
        });

        if (!user) {
            return null;
        }

        const allergies = await db.query.userAllergies.findMany({
            where: eq(userAllergies.userId, userId),
        });

        return {
            ...user,
            allergies: allergies.map((a) => a.allergy),
        };
    },

    // Get current user profile
    async getProfile(userId: string) {
        const user = await db.query.users.findFirst({
            where: eq(users.id, userId),
        });

        if (!user) {
            return null;
        }

        const allergies = await db.query.userAllergies.findMany({
            where: eq(userAllergies.userId, userId),
        });

        return {
            ...user,
            allergies: allergies.map((a) => a.allergy),
        };
    },

    // Update user profile
    async updateProfile(
        userId: string,
        data: {
            name?: string;
            phone?: string;
            birthDate?: string;
            gender?: string;
            bloodType?: string;
            image?: string;
        }
    ) {
        const [updated] = await db
            .update(users)
            .set({
                ...data,
                updatedAt: new Date(),
            })
            .where(eq(users.id, userId))
            .returning();

        return updated;
    },

    // Get user allergies
    async getAllergies(userId: string) {
        const allergies = await db.query.userAllergies.findMany({
            where: eq(userAllergies.userId, userId),
        });

        return allergies.map((a) => a.allergy);
    },

    // Add allergy
    async addAllergy(userId: string, allergy: string) {
        const allergyId = `ALR${Date.now()}`;
        const [created] = await db
            .insert(userAllergies)
            .values({ id: allergyId, userId, allergy })
            .returning();

        return created;
    },

    // Remove allergy
    async removeAllergy(userId: string, allergyId: string) {
        await db
            .delete(userAllergies)
            .where(eq(userAllergies.id, allergyId));
    },
};
