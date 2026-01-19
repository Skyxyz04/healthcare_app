import express from "express";
import cors from "cors";
import { env } from "./config/env.js";
import { authHandler } from "./middleware/auth.middleware.js";
import { notFoundHandler, errorHandler } from "./middleware/error.middleware.js";
import routes from "./routes/index.js";

const app = express();

// ============================================
// Middleware
// ============================================
app.use(
    cors({
        origin: env.CORS_ORIGIN,
        credentials: true,
    })
);
app.use(express.json());

// ============================================
// Health Check
// ============================================
app.get("/api/health", (req, res) => {
    res.json({
        status: "ok",
        timestamp: new Date().toISOString(),
        environment: env.NODE_ENV,
    });
});

// ============================================
// Better Auth Routes
// ============================================
app.all("/api/auth/*", authHandler);

// ============================================
// API Routes
// ============================================
app.use("/api", routes);

// ============================================
// Error Handling
// ============================================
app.use(notFoundHandler);
app.use(errorHandler);

// ============================================
// Start Server
// ============================================
const port = env.API_PORT;
const host = env.API_HOST;

app.listen(port, () => {
    console.log(`
🏥 Healthcare API Server
========================
Environment: ${env.NODE_ENV}
Server:      http://${host}:${port}
Health:      http://${host}:${port}/api/health
Auth:        http://${host}:${port}/api/auth/*
  `);
});

export default app;
