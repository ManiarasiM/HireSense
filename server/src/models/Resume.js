
import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        fileName: {
            type: String,
            required: true
        },

        extractedText: {
            type: String,
            required: true,
            select: false
        },

        overallScore: {
            type: Number,
            min: 0,
            max: 100,
            required: true
        },

        professionalSummary: {
            type: String,
            default: ""
        },

        technicalSkills: {
            type: [String],
            default: []
        },

        softSkills: {
            type: [String],
            default: []
        },

        experienceLevel: {
            type: String,
            default: ""
        },

        strengths: {
            type: [String],
            default: []
        },

        weaknesses: {
            type: [String],
            default: []
        },

        missingSkills: {
            type: [String],
            default: []
        },

        improvementSuggestions: {
            type: [String],
            default: []
        }
    },
    {
        timestamps: true
    }
);

const Resume = mongoose.model("Resume", resumeSchema);

export default Resume;
