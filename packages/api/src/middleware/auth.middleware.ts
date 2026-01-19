import type { Request, Response, NextFunction } from "express";
import { auth } from "../lib/auth.js";
import { fromNodeHeaders, toNodeHandler } from "better-auth/node";

// Middleware to verify session and attach user to request
export async function requireAuth(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const session = await auth.api.getSession({
            headers: fromNodeHeaders(req.headers),
        });

        if (!session) {
            return res.status(401).json({ error: "Unauthorized" });
        }

        // Attach session to request for use in routes
        (req as any).session = session;
        (req as any).user = session.user;

        next();
    } catch (error) {
        console.error("Auth error:", error);
        return res.status(401).json({ error: "Unauthorized" });
    }
}

// Optional auth - doesn't fail if no session
export async function optionalAuth(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const session = await auth.api.getSession({
            headers: fromNodeHeaders(req.headers),
        });

        if (session) {
            (req as any).session = session;
            (req as any).user = session.user;
        }

        next();
    } catch (error) {
        // Silently continue without auth
        next();
    }
}

// Handler for Better Auth endpoints
export const authHandler = toNodeHandler(auth);
