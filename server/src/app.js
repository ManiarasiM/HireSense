
import express from "express";
import cors from "cors";
import helmet from "helmet";
import authRoutes from "./routes/authRoutes.js";

import userRoutes from "./routes/userRoutes.js";

import resumeRoutes from "./routes/resumeRoutes.js";
import jobMatchRoutes from "./routes/jobMatchRoutes.js";

import skillRoadmapRoutes from "./routes/skillRoadmapRoutes.js";
import interviewRoutes from "./routes/interviewRoutes.js";
import applicationRoutes from "./routes/applicationRoutes.js";

const app = express();

// Security middleware
app.use(helmet());

// Allow frontend requests
app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173"
}));

// Parse incoming JSON data
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/resumes", resumeRoutes);
app.use("/api/job-match", jobMatchRoutes);
app.use("/api/skill-roadmap", skillRoadmapRoutes);
app.use("/api/interview", interviewRoutes);
app.use("/api/applications", applicationRoutes);

// Test API
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "HireSense AI backend is running!"
    });
});

export default app;
