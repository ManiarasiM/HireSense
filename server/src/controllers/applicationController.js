
import mongoose from "mongoose";
import Application from "../models/Application.js";

// Add a new job application
export const createApplication = async (req, res) => {
    try {
        const {
            companyName,
            jobRole,
            jobLocation,
            applicationStatus,
            applicationDate,
            jobLink,
            notes
        } = req.body;

        if (!companyName?.trim() || !jobRole?.trim()) {
            return res.status(400).json({
                success: false,
                message: "Company name and job role are required"
            });
        }

        const application = await Application.create({
            user: req.user._id,
            companyName,
            jobRole,
            jobLocation,
            applicationStatus,
            applicationDate,
            jobLink,
            notes
        });

        return res.status(201).json({
            success: true,
            message: "Job application added successfully",
            application
        });

    } catch (error) {
        console.error("Create Application Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to add job application"
        });
    }
};

// Get logged-in user's applications
export const getMyApplications = async (req, res) => {
    try {
        const applications = await Application.find({
            user: req.user._id
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: applications.length,
            applications
        });

    } catch (error) {
        console.error("Get Applications Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch applications"
        });
    }
};

// Delete an application
export const deleteApplication = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid application ID"
            });
        }

        const application = await Application.findOneAndDelete({
            _id: id,
            user: req.user._id
        });

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Application not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Application deleted successfully"
        });

    } catch (error) {
        console.error("Delete Application Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to delete application"
        });
    }
};
