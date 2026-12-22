
import express from "express";
import protect from "../middleware/authMiddleware.js";
import { getInterviewQuestions } from "../controllers/interviewController.js";

const router = express.Router();

router.post("/", protect, getInterviewQuestions);

export default router;
