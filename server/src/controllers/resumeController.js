import { extractPDFText } from "../services/pdfService.js";
import { analyzeResumeWithAI } from "../services/geminiService.js";
import Resume from "../models/Resume.js";
import fs from "fs/promises";

export const uploadResume = async (req, res) => {
    if (!req.file) {
        return res.status(400).json({
            success: false,
            message: "Please upload a PDF resume"
        });
    }

    try {
        // Step 1: Extract text from PDF
        const extractedText = await extractPDFText(req.file.path);

        // Step 2: Analyze resume using Gemini
        const analysis = await analyzeResumeWithAI(extractedText);

        // Step 3: Save analysis in MongoDB
        const savedResume = await Resume.create({
            user: req.user._id,
            fileName: req.file.originalname,
            extractedText,
            overallScore: analysis.overallScore,
            professionalSummary: analysis.professionalSummary,
            technicalSkills: analysis.technicalSkills,
            softSkills: analysis.softSkills,
            experienceLevel: analysis.experienceLevel,
            strengths: analysis.strengths,
            weaknesses: analysis.weaknesses,
            missingSkills: analysis.missingSkills,
            improvementSuggestions: analysis.improvementSuggestions
        });

        // Step 4: Send response
        return res.status(201).json({
            success: true,
            message: "Resume analyzed and saved successfully",
            resume: {
                id: savedResume._id,
                fileName: savedResume.fileName,
                analysis: {
                    overallScore: savedResume.overallScore,
                    professionalSummary: savedResume.professionalSummary,
                    technicalSkills: savedResume.technicalSkills,
                    softSkills: savedResume.softSkills,
                    experienceLevel: savedResume.experienceLevel,
                    strengths: savedResume.strengths,
                    weaknesses: savedResume.weaknesses,
                    missingSkills: savedResume.missingSkills,
                    improvementSuggestions: savedResume.improvementSuggestions
                },
                createdAt: savedResume.createdAt
            }
        });

    } catch (error) {
        console.error("Resume Analysis Error:", error.message);

        return res.status(500).json({
            success: false,
            message: error.message
        });

    } finally {
        await fs.unlink(req.file.path).catch(() => {});
    }
};

export const getMyResumes = async (req, res) => {
    try {
        // Get resumes belonging to the logged-in user
        const resumes = await Resume.find({
            user: req.user._id
        })
        .select("-extractedText")
        .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: resumes.length,
            resumes
        });

    } catch (error) {
        console.error("Get Resumes Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch resume history"
        });
    }
};


export const deleteResume = async (req, res) => {
    try {
        const { id } = req.params;

        // Find resume belonging to the logged-in user
        const resume = await Resume.findOne({
            _id: id,
            user: req.user._id
        });

        if (!resume) {
            return res.status(404).json({
                success: false,
                message: "Resume not found"
            });
        }

        // Delete resume from MongoDB
        await Resume.findByIdAndDelete(resume._id);

        return res.status(200).json({
            success: true,
            message: "Resume deleted successfully"
        });

    } catch (error) {
        console.error("Delete Resume Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to delete resume"
        });
    }
};


