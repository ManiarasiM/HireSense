
import express from "express";
import protect from "../middleware/authMiddleware.js";

import {
    createApplication,
    getMyApplications,
    deleteApplication
} from "../controllers/applicationController.js";

const router = express.Router();

router.post("/", protect, createApplication);
router.get("/", protect, getMyApplications);
router.delete("/:id", protect, deleteApplication);

export default router;
