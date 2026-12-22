
import mongoose from "mongoose";
import Resume from "../models/Resume.js";
import { generateSkillRoadmap } from "../services/skillRoadmapService.js";

export const getSkillRoadmap = async (req, res) => {
    try {
        const { resumeId } = req.body;

        if (!resumeId) {
            return res.status(400).json({
                success: false,
                message: "Resume ID is required"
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
        });

        if (!resume) {
            return res.status(404).json({
                success: false,
                message: "Resume not found"
            });
        }

        const roadmap = await generateSkillRoadmap(
            resume.missingSkills,
            resume.technicalSkills
        );

        return res.status(200).json({
            success: true,
            message: "Skill roadmap generated successfully",
            roadmap
        });

    } catch (error) {
        console.error("Skill Roadmap Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to generate skill roadmap"
        });
    }
};
