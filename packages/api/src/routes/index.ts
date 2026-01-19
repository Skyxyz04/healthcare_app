import { Router } from "express";
import usersRoutes from "./users.routes.js";
import doctorsRoutes from "./doctors.routes.js";
import hospitalsRoutes from "./hospitals.routes.js";
import labRoutes from "./lab.routes.js";
import pharmacyRoutes from "./pharmacy.routes.js";
import appointmentsRoutes from "./appointments.routes.js";
import consultationsRoutes from "./consultations.routes.js";
import walletRoutes from "./wallet.routes.js";
import notificationsRoutes from "./notifications.routes.js";
import articlesRoutes from "./articles.routes.js";
import ordersRoutes from "./orders.routes.js";
import remindersRoutes from "./reminders.routes.js";
import controlSchedulesRoutes from "./control-schedules.routes.js";

const router = Router();

// Mount routes
router.use("/users", usersRoutes);
router.use("/doctors", doctorsRoutes);
router.use("/hospitals", hospitalsRoutes);
router.use("/lab", labRoutes);
router.use("/pharmacy", pharmacyRoutes);
router.use("/appointments", appointmentsRoutes);
router.use("/consultations", consultationsRoutes);
router.use("/wallet", walletRoutes);
router.use("/notifications", notificationsRoutes);
router.use("/articles", articlesRoutes);
router.use("/orders", ordersRoutes);
router.use("/reminders", remindersRoutes);
router.use("/control-schedules", controlSchedulesRoutes);

export default router;
