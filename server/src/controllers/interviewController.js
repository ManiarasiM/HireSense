
import mongoose from "mongoose";
import Resume from "../models/Resume.js";
import { generateInterviewQuestions } from "../services/interviewService.js";

export const getInterviewQuestions = async (req, res) => {
    try {
        const { resumeId, jobRole } = req.body;

        if (!resumeId || !jobRole?.trim()) {
            return res.status(400).json({
                success: false,
                message: "Resume ID and job role are required"
            });
        }

        if (!mongoose.isValidObjectId(resumeId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid resume ID"
            });
        }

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

        const questions = await generateInterviewQuestions(
            resume.extractedText,
            jobRole
        );

        return res.status(200).json({
            success: true,
            message: "Interview questions generated successfully",
            questions
        });

    } catch (error) {
        console.error("Interview Preparation Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to generate interview questions"
        });
    }
};
