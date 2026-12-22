
import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        companyName: {
            type: String,
            required: true,
            trim: true
        },
        jobRole: {
            type: String,
            required: true,
            trim: true
        },
        jobLocation: {
            type: String,
            trim: true,
            default: ""
        },
        applicationStatus: {
            type: String,
            enum: [
                "Applied",
                "Interview",
                "Selected",
                "Rejected"
            ],
            default: "Applied"
        },
        applicationDate: {
            type: Date,
            default: Date.now
        },
        jobLink: {
            type: String,
            trim: true,
            default: ""
        },
        notes: {
            type: String,
            trim: true,
            default: ""
        }
    },
    { timestamps: true }
);

const Application = mongoose.model(
    "Application",
    applicationSchema
);

export default Application;
