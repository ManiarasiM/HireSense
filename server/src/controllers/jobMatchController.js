
import mongoose from "mongoose";
import Resume from "../models/Resume.js";
import { matchResumeWithJob } from "../services/jobMatchService.js";

export const matchJobDescription = async (req, res) => {
    try {
        const { resumeId, jobDescription } = req.body;

        // Step 1: Validate input
        if (!resumeId || !jobDescription?.trim()) {
            return res.status(400).json({
                success: false,
                message: "Resume ID and job description are required"
            });
        }

        // Step 2: Validate MongoDB ID
        if (!mongoose.isValidObjectId(resumeId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid resume ID"
            });
        }

        // Step 3: Find the user's resume
        const resume = await Resume.findOne({
            _id: resumeId,
            user: req.user._id
        }).select("+extractedText");

        if (!resume) {
            return res.status(404).json({
                success: false,
                message: "Resume not found"
            });
        }

        // Step 4: Compare resume with job description
        const result = await matchResumeWithJob(
            resume.extractedText,
            jobDescription
        );

        // Step 5: Return matching result
        return res.status(200).json({
            success: true,
            message: "Job matching completed successfully",
            result
        });

    } catch (error) {
        console.error("Job Matching Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to match resume with job description"
        });
    }
};
