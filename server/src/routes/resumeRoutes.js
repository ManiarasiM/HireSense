
import express from "express";
import protect from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";
import {
    uploadResume,
    getMyResumes,
    deleteResume
} from "../controllers/resumeController.js";
const router = express.Router();

// Protected resume upload API
router.post(
    "/upload",
    protect,
    upload.single("resume"),
    uploadResume
);

router.get("/my-resumes", protect, getMyResumes);

router.delete(
    "/:id",
    protect,
    deleteResume
);

export default router;
