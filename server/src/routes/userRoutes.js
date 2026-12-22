
import express from "express";
import protect from "../middleware/authMiddleware.js";
import {
    getMyProfile,
    getDashboardStats
} from "../controllers/userController.js";

const router = express.Router();

router.get("/profile", protect, getMyProfile);
router.get("/dashboard-stats", protect, getDashboardStats);

export default router;
