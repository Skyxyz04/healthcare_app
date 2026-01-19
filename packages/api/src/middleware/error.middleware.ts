import type { Request, Response, NextFunction, ErrorRequestHandler } from "express";

// Custom error class
export class AppError extends Error {
    statusCode: number;
    isOperational: boolean;

    constructor(message: string, statusCode: number) {
        super(message);
        this.statusCode = statusCode;
        this.isOperational = true;

        Error.captureStackTrace(this, this.constructor);
    }
}

// 404 handler
export function notFoundHandler(req: Request, res: Response, next: NextFunction) {
    res.status(404).json({ error: "Not found" });
}

// Global error handler
export const errorHandler: ErrorRequestHandler = (
    err: Error | AppError,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    console.error("Error:", err);

    if (err instanceof AppError) {
        return res.status(err.statusCode).json({
            error: err.message,
        });
    }

    // Default to 500 for unhandled errors
    return res.status(500).json({
        error: "Internal server error",
    });
};
