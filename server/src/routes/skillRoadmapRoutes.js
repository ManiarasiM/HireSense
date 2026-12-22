
import express from "express";
import protect from "../middleware/authMiddleware.js";
import { getSkillRoadmap } from "../controllers/skillRoadmapController.js";

const router = express.Router();

router.post("/", protect, getSkillRoadmap);

export default router;
